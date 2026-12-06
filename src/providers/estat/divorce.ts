import { Provider } from "@/providers/types";
import { DataPoint } from "@/types/data";
import { PREFECTURES } from "@/lib/prefectures";
import { callGetStatsData, buildClassNameMap,
  buildTimeYearMap, buildTotalFilters, transformEstatResponse, summarizeClassifications, getEstatAppId } from "./shared";

/**
 * e-Stat API から「都道府県別 離婚率（人口千対）」を取得するProvider。
 * 出典: 厚生労働省「人口動態統計」（人口動態調査 上巻 10-1 都道府県別にみた年次別離婚件数・離婚率）
 *
 * .env / Vercelの環境変数:
 *   ESTAT_APP_ID=（人口・出生率と共通）
 *   ESTAT_STATS_ID_DIVORCE=使いたい統計表のstatsDataId（任意。未設定なら下記デフォルトを使用）
 *
 * デフォルトのstatsDataId "0003411861" は上記の統計表を指す。
 */
export const estatDivorceProvider: Provider = {
  id: "estat-divorce",
  datasetId: "divorce",

  async fetch(): Promise<DataPoint[]> {
    const appId = getEstatAppId();

    if (!appId) {
      console.warn("[estat/divorce] ESTAT_APP_ID 未設定のためモックデータを使用します");
      return mockDivorce();
    }

    try {
      const points = await fetchFromEstat(appId);
      if (points.length === 0) {
        console.warn(
          "[estat/divorce] e-Statから0件しか取得できなかったためモックデータにフォールバックします"
        );
        return mockDivorce();
      }
      return points;
    } catch (err) {
      console.error(
        "[estat/divorce] e-Stat APIの取得に失敗したためモックデータにフォールバックします:",
        err
      );
      return mockDivorce();
    }
  }
};

async function fetchFromEstat(appId: string): Promise<DataPoint[]> {
  const statsDataId = process.env.ESTAT_STATS_ID_DIVORCE ?? "0003411861";
  const areaClassId = process.env.ESTAT_AREA_CLASS_ID ?? "area";

  const json = await callGetStatsData(appId, statsDataId);

  const areaNameByCode = buildClassNameMap(json, areaClassId);
  const timeYearMap = buildTimeYearMap(json);
  const totalFilters = buildTotalFilters(json, areaClassId, pickDivorceRateClass);
  const points = transformEstatResponse(json, "divorce", areaNameByCode, totalFilters, timeYearMap);
  validateDivorceRates(points);

  const years = Array.from(new Set(points.map((p) => p.year))).sort();
  console.log(
    `[estat/divorce] statsDataId=${statsDataId} 取得件数=${points.length} 年=[${years.join(",")}] 分類軸=${summarizeClassifications(json, areaClassId)}`
  );

  return points;
}

/**
 * 離婚表（0003411861）の指標軸は「離婚件数」「離婚率（人口千対）」の2系列で、
 * 共有ヘルパーの既定（先頭選択）では件数が選ばれてしまう。
 * 2026-12-06にライブの県ページで離婚件数が「離婚率 10,562‰」として
 * 表示される事故が発覚した（埼玉 2024年: 件数 10,562件 / 率 1.44‰）。
 *
 * 指標軸（「離婚」を含む分類、または「件数」と「率」が同居する軸）では
 * 率の分類を明示的に選ぶ。率が見つからなければ例外を投げ、件数系列が
 * 率として公開されるのを防ぐ（fetch側のcatchでモックへフォールバックし、
 * 本番syncではモック検知でビルドが失敗するため、誤表示よりは目立つ）。
 * 指標軸以外は undefined を返して既定動作に任せる。
 */
export function pickDivorceRateClass(axisId: string, classNames: string[]): string | undefined {
  const mentionsDivorce = classNames.some((n) => n.includes("離婚"));
  const hasCountAndRate =
    classNames.some((n) => n.includes("件数")) &&
    classNames.some((n) => n.includes("率") && !n.includes("件数"));
  if (!mentionsDivorce && !hasCountAndRate) return undefined;

  const rate = classNames.find(
    (n) => n.includes("離婚率") || (n.includes("率") && !n.includes("件数"))
  );
  if (!rate) {
    throw new Error(
      `[estat/divorce] 離婚率の分類が見つかりません（軸 ${axisId}: ${classNames.join(" / ")}）`
    );
  }
  return rate;
}

/**
 * 離婚率（人口千対）の妥当範囲チェック。都道府県の離婚率は 1.0〜2.2‰ 程度で、
 * 件数系列（数百〜数万）が混ざると即座に範囲外になる。
 * 範囲外の値があれば例外を投げる（fetch側でモックへフォールバックし、
 * 本番syncではモック検知でビルドが失敗する）。
 */
export function validateDivorceRates(points: DataPoint[]): void {
  const bad = points.filter((p) => !(p.value > 0 && p.value < 10));
  if (bad.length > 0) {
    const sample = bad
      .slice(0, 3)
      .map((p) => `${p.areaName} ${p.year}年=${p.value}`)
      .join("、");
    throw new Error(
      `[estat/divorce] 離婚率として範囲外の値を検出しました（${sample}）。件数系列が混ざっている可能性があります`
    );
  }
}

function mockDivorce(): DataPoint[] {
  const base: Record<string, number> = {
    "13": 1.85, // 東京都
    "47": 2.4, // 沖縄県（全国的に高い傾向）
    "18": 1.35 // 福井県（全国的に低い傾向）
  };
  const years = [2020, 2021, 2022, 2023, 2024];

  return PREFECTURES.flatMap((pref) => {
    const value = base[pref.code] ?? 1.6 + (Number(pref.code) % 8) * 0.05;
    return years.map((year, i) => ({
      dataset: "divorce",
      areaCode: pref.code,
      areaName: pref.name,
      year,
      value: Number((value - 0.01 * (years.length - 1 - i)).toFixed(2))
    }));
  });
}
