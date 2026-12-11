import { Provider } from "@/providers/types";
import { DataPoint } from "@/types/data";
import { PREFECTURES } from "@/lib/prefectures";
import { callGetStatsData, buildClassNameMap,
  buildTimeYearMap, buildTotalFilters, transformEstatResponse, summarizeClassifications, getEstatAppId } from "./shared";

/**
 * e-Stat API から「都道府県別 婚姻率（人口千対）」を取得するProvider。
 * 出典: 厚生労働省「人口動態統計」（人口動態調査 上巻 9-1 都道府県別にみた年次別婚姻件数・婚姻率）
 *
 * .env / Vercelの環境変数:
 *   ESTAT_APP_ID=（人口・出生率と共通）
 *   ESTAT_STATS_ID_MARRIAGE=使いたい統計表のstatsDataId（任意。未設定なら下記デフォルトを使用）
 *
 * デフォルトのstatsDataId "0003411835" は上記の統計表を指す。
 * 婚姻率は分母が日本人人口の公表値を使うこと。件数を総人口で割って計算してはならない
 * （離婚率で同じ誤りを犯し、2026-12-06に修正した）。
 */
export const estatMarriageProvider: Provider = {
  id: "estat-marriage",
  datasetId: "marriage",

  async fetch(): Promise<DataPoint[]> {
    const appId = getEstatAppId();

    if (!appId) {
      console.warn("[estat/marriage] ESTAT_APP_ID 未設定のためモックデータを使用します");
      return mockMarriage();
    }

    try {
      const points = await fetchFromEstat(appId);
      if (points.length === 0) {
        console.warn(
          "[estat/marriage] e-Statから0件しか取得できなかったためモックデータにフォールバックします"
        );
        return mockMarriage();
      }
      return points;
    } catch (err) {
      console.error(
        "[estat/marriage] e-Stat APIの取得に失敗したためモックデータにフォールバックします:",
        err
      );
      return mockMarriage();
    }
  }
};

async function fetchFromEstat(appId: string): Promise<DataPoint[]> {
  const statsDataId = process.env.ESTAT_STATS_ID_MARRIAGE ?? "0003411835";
  const areaClassId = process.env.ESTAT_AREA_CLASS_ID ?? "area";

  const json = await callGetStatsData(appId, statsDataId);

  const areaNameByCode = buildClassNameMap(json, areaClassId);
  const timeYearMap = buildTimeYearMap(json);
  const totalFilters = buildTotalFilters(json, areaClassId, pickMarriageRateClass);
  const points = transformEstatResponse(json, "marriage", areaNameByCode, totalFilters, timeYearMap);
  validateMarriageRates(points);

  const years = Array.from(new Set(points.map((p) => p.year))).sort();
  console.log(
    `[estat/marriage] statsDataId=${statsDataId} 取得件数=${points.length} 年=[${years.join(",")}] 分類軸=${summarizeClassifications(json, areaClassId)}`
  );

  return points;
}

/**
 * 婚姻表（0003411835）の指標軸は「婚姻件数」「婚姻率（人口千対）」の2系列で、
 * 共有ヘルパーの既定（先頭選択）では件数が選ばれてしまう。
 * 離婚表（0003411861）と同じ構造のため、離婚率と同じ選び方をする。
 * 指標軸（「婚姻」を含む分類、または「件数」と「率」が同居する軸）では
 * 率の分類を明示的に選ぶ。率が見つからなければ例外を投げ、件数系列が
 * 率として公開されるのを防ぐ。
 * 指標軸以外は undefined を返して既定動作に任せる。
 */
export function pickMarriageRateClass(axisId: string, classNames: string[]): string | undefined {
  const mentionsMarriage = classNames.some((n) => n.includes("婚姻"));
  const hasCountAndRate =
    classNames.some((n) => n.includes("件数")) &&
    classNames.some((n) => n.includes("率") && !n.includes("件数"));
  if (!mentionsMarriage && !hasCountAndRate) return undefined;

  const rate = classNames.find(
    (n) => n.includes("婚姻率") || (n.includes("率") && !n.includes("件数"))
  );
  if (!rate) {
    throw new Error(
      `[estat/marriage] 婚姻率の分類が見つかりません（軸 ${axisId}: ${classNames.join(" / ")}）`
    );
  }
  return rate;
}

/**
 * 婚姻率（人口千対）の妥当範囲チェック。近年の都道府県の婚姻率は 2.5〜5.7‰ 程度だが、
 * e-Stat表は1935年からの年次を返すため、戦後直後など歴史的な年は10‰を超える
 * （北海道1947年=10.7、1960年=10.1、1970年=10.0。いずれも公表値）。
 * 上限は歴史的な最大値（約12‰）に余裕を持たせて15とし、件数系列（数千〜数万）が
 * 混ざった場合だけを範囲外として検出する。
 * 範囲外の値があれば例外を投げる（fetch側でモックへフォールバックし、
 * 本番syncではモック検知でビルドが失敗する）。
 */
export function validateMarriageRates(points: DataPoint[]): void {
  const bad = points.filter((p) => !(p.value > 0 && p.value < 15));
  if (bad.length > 0) {
    const sample = bad
      .slice(0, 3)
      .map((p) => `${p.areaName} ${p.year}年=${p.value}`)
      .join("、");
    throw new Error(
      `[estat/marriage] 婚姻率として範囲外の値を検出しました（${sample}）。件数系列が混ざっている可能性があります`
    );
  }
}

/**
 * モック（ESTAT_APP_ID 未設定時のフォールバック）。
 * 離婚のモックと違い、ここには厚生労働省「人口動態統計」の公表値そのもの
 * （data/normalized/marriage.json と同じ値、2026-12-11に公式の第5表・第3表-2から検証済み）
 * を入れてある。フォールバック時でも誤った率が表示されないようにするため。
 * 年は [2021, 2022, 2023, 2024] の順。
 */
const MOCK_YEARS = [2021, 2022, 2023, 2024];

const MOCK_VALUES: Record<string, number[]> = {
    "01": [3.8, 3.7, 3.4, 3.5], // 北海道
    "02": [3.1, 3.1, 2.8, 2.9], // 青森県
    "03": [3.1, 3, 2.9, 2.9], // 岩手県
    "04": [3.8, 3.7, 3.5, 3.7], // 宮城県
    "05": [2.8, 2.6, 2.5, 2.5], // 秋田県
    "06": [3.2, 3.1, 2.9, 2.9], // 山形県
    "07": [3.5, 3.4, 3.2, 3.2], // 福島県
    "08": [3.6, 3.7, 3.4, 3.5], // 茨城県
    "09": [3.8, 3.8, 3.6, 3.6], // 栃木県
    "10": [3.6, 3.6, 3.4, 3.4], // 群馬県
    "11": [4, 4, 3.9, 4], // 埼玉県
    "12": [4, 4.1, 3.8, 4], // 千葉県
    "13": [5.2, 5.6, 5.3, 5.7], // 東京都
    "14": [4.3, 4.5, 4.3, 4.4], // 神奈川県
    "15": [3.3, 3.2, 3, 3.1], // 新潟県
    "16": [3.5, 3.5, 3.3, 3.4], // 富山県
    "17": [3.8, 3.8, 3.5, 3.5], // 石川県
    "18": [3.8, 3.8, 3.6, 3.6], // 福井県
    "19": [3.8, 3.7, 3.6, 3.6], // 山梨県
    "20": [3.7, 3.7, 3.4, 3.5], // 長野県
    "21": [3.5, 3.5, 3.3, 3.4], // 岐阜県
    "22": [3.8, 3.8, 3.6, 3.6], // 静岡県
    "23": [4.6, 4.6, 4.4, 4.5], // 愛知県
    "24": [3.8, 3.8, 3.6, 3.7], // 三重県
    "25": [4.2, 4.1, 3.8, 3.9], // 滋賀県
    "26": [3.8, 3.9, 3.5, 3.7], // 京都府
    "27": [4.6, 4.7, 4.5, 4.7], // 大阪府
    "28": [3.9, 3.9, 3.7, 3.8], // 兵庫県
    "29": [3.4, 3.3, 3.1, 3], // 奈良県
    "30": [3.6, 3.6, 3.3, 3.4], // 和歌山県
    "31": [3.6, 3.7, 3.4, 3.3], // 鳥取県
    "32": [3.6, 3.3, 3.3, 3.1], // 島根県
    "33": [4, 4, 3.7, 3.8], // 岡山県
    "34": [4.1, 4, 3.8, 3.8], // 広島県
    "35": [3.6, 3.5, 3.2, 3.3], // 山口県
    "36": [3.5, 3.4, 3.3, 3.4], // 徳島県
    "37": [3.9, 3.7, 3.6, 3.7], // 香川県
    "38": [3.5, 3.5, 3.3, 3.3], // 愛媛県
    "39": [3.4, 3.3, 3, 3.2], // 高知県
    "40": [4.4, 4.3, 4.1, 4.2], // 福岡県
    "41": [3.7, 3.7, 3.5, 3.4], // 佐賀県
    "42": [3.7, 3.5, 3.2, 3.3], // 長崎県
    "43": [3.8, 3.7, 3.4, 3.6], // 熊本県
    "44": [3.7, 3.7, 3.4, 3.4], // 大分県
    "45": [3.7, 3.6, 3.5, 3.4], // 宮崎県
    "46": [3.7, 3.6, 3.3, 3.3], // 鹿児島県
    "47": [4.8, 4.5, 4.4, 4.4], // 沖縄県
};

function mockMarriage(): DataPoint[] {
  return PREFECTURES.flatMap((pref) => {
    const values = MOCK_VALUES[pref.code];
    if (!values) return [];
    return values.map((value, i) => ({
      dataset: "marriage",
      areaCode: pref.code,
      areaName: pref.name,
      year: MOCK_YEARS[i],
      value
    }));
  });
}
