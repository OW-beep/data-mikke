"use client";

import { useMemo, useState } from "react";
import { ScatterPlot } from "@/components/ScatterPlot";
import {
  pearsonCorrelation,
  describeCorrelationStrength,
  mean,
  standardDeviation,
  deviationValue
} from "@/lib/stats";

export interface CorrelationDataset {
  id: string;
  title: string;
  unit: string;
  category: string;
  year: number | null;
  values: Record<string, number>;
}

export interface CorrelationPrefecture {
  code: string;
  name: string;
  slug: string;
}

const PRESETS: { label: string; reason: string; x: string; y: string }[] = [
  {
    label: "高齢化率 × 年少人口割合",
    reason: "どちらも人口構成から決まる指標",
    x: "agingRatio",
    y: "childrenRatio"
  },
  {
    label: "県民所得 × 賃金（月額）",
    reason: "お金の指標同士。連動しているか",
    x: "income",
    y: "salary"
  },
  {
    label: "塩分摂取量 × 男性の平均寿命",
    reason: "塩分と寿命の関係を、記事の主張ではなく自分の目で確かめる",
    x: "saltIntake",
    y: "lifeExpectancyMale"
  }
];

/**
 * 自由な2指標の相関ツール。
 * 「2つの指標は関係しているか」という読者の疑問に、記事を読むのではなく
 * 自分の手で確かめる手段を出す。相関係数・散布図・偏差値つき一覧を、
 * その場の実データから毎回計算する。
 */
export function CorrelationTool({
  datasets,
  prefectures
}: {
  datasets: CorrelationDataset[];
  prefectures: CorrelationPrefecture[];
}) {
  const [xId, setXId] = useState("agingRatio");
  const [yId, setYId] = useState("childrenRatio");

  const categories = useMemo(
    () => Array.from(new Set(datasets.map((d) => d.category))),
    [datasets]
  );

  const x = datasets.find((d) => d.id === xId);
  const y = datasets.find((d) => d.id === yId);

  const result = useMemo(() => {
    if (!x || !y || x.id === y.id) return null;
    const mapX = new Map(Object.entries(x.values));
    const mapY = new Map(Object.entries(y.values));
    const corr = pearsonCorrelation(mapX, mapY);
    const xs = [...mapX.values()];
    const ys = [...mapY.values()];
    const mx = mean(xs);
    const my = mean(ys);
    const sdx = standardDeviation(xs);
    const sdy = standardDeviation(ys);
    const rows = prefectures
      .map((p) => {
        const xv = mapX.get(p.code);
        const yv = mapY.get(p.code);
        if (xv === undefined || yv === undefined) return null;
        return {
          code: p.code,
          name: p.name,
          slug: p.slug,
          x: xv,
          y: yv,
          devX: mx !== null && sdx !== null ? deviationValue(xv, mx, sdx) : null,
          devY: my !== null && sdy !== null ? deviationValue(yv, my, sdy) : null
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null)
      // Xの偏差値が高い県から並べる。「Xが突出している県」が一目で分かる。
      .sort((a, b) => (b.devX ?? 0) - (a.devX ?? 0));
    return {
      corr,
      rows,
      scatter: rows.map((r) => ({ areaName: r.name, x: r.x, y: r.y }))
    };
  }, [x, y, prefectures]);

  const yearsDiffer = x && y && x.year !== null && y.year !== null && x.year !== y.year;

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}>
        <label>
          指標A（横軸）：{" "}
          <select value={xId} onChange={(e) => setXId(e.target.value)} style={{ fontSize: 15, padding: "4px 8px" }}>
            {categories.map((c) => (
              <optgroup key={c} label={c}>
                {datasets
                  .filter((d) => d.category === c)
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}（{d.unit}）
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label>
          指標B（縦軸）：{" "}
          <select value={yId} onChange={(e) => setYId(e.target.value)} style={{ fontSize: 15, padding: "4px 8px" }}>
            {categories.map((c) => (
              <optgroup key={c} label={c}>
                {datasets
                  .filter((d) => d.category === c)
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}（{d.unit}）
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      <p style={{ marginTop: 12 }}>
        試してみる組み合わせ：{" "}
        {PRESETS.map((p, i) => (
          <span key={p.label}>
            {i > 0 && " / "}
            <button
              type="button"
              onClick={() => {
                setXId(p.x);
                setYId(p.y);
              }}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                color: "var(--dm-teal)",
                textDecoration: "underline",
                cursor: "pointer",
                fontSize: 14
              }}
              title={p.reason}
            >
              {p.label}
            </button>
          </span>
        ))}
      </p>

      {!x || !y ? (
        <p style={{ color: "var(--dm-muted)" }}>指標のデータが読み込めませんでした。</p>
      ) : x.id === y.id ? (
        <p style={{ color: "var(--dm-muted)" }}>
          同じ指標を選んでいます。別の指標を選んでください。同じ指標同士の相関係数は必ず1になります。
        </p>
      ) : result ? (
        <>
          <h2 style={{ marginTop: 24 }}>
            {x.title}と{y.title}の関係
          </h2>
          <p>
            相関係数 r ={" "}
            <strong className="dm-mono">
              {result.corr ? result.corr.r.toFixed(3) : "算出不可"}
            </strong>
            {result.corr &&
              `（${describeCorrelationStrength(result.corr.r)}相関、n=${result.corr.n}）`}
            。{x.title}は{x.year}年、{y.title}は{y.year}年のデータです。
          </p>
          {yearsDiffer && (
            <p className="dm-doc-updated">
              ※ 2つの指標の年が違います（{x.title}は{x.year}年、{y.title}は{y.year}年）。
              同じ時点の関係ではないため、読み取りは参考程度にしてください。
            </p>
          )}
          <ScatterPlot
            data={result.scatter}
            xLabel={`${x.title}（${x.unit}）`}
            yLabel={`${y.title}（${y.unit}）`}
          />

          <h3 style={{ marginTop: 24 }}>この結果の読み方</h3>
          <p>
            相関係数は-1〜1の値で、2つの指標がどれだけ連動しているかを表します。|r|が0.7以上なら強い、0.4以上なら中程度、0.2以上なら弱い、0.2未満ならほとんど無い、という目安です。
            ただし<strong>相関は因果関係を意味しません</strong>。2つが連動していても、どちらかがどちらかの原因とは限りません。両方に共通の原因（たとえば人口規模や都市化の度合い）があって、見かけ上連動していることもあります。
            また都道府県は47しかないため、外れ値が1つあるだけで相関係数が大きく動くことがあります。都道府県単位の集計データから、個人単位の関係を推測すること（生態学的誤謬）にも注意してください。
          </p>
          <p>
            生の件数そのものの指標同士（病院数と図書館数など）は、人口規模という共通の原因で相関が高く出やすい組み合わせです。人口の影響を除いて見たいときは、「人口10万人あたり」の指標（人口10万人あたり病院数など）で比べ直すと見え方が変わることがあります。
          </p>
          <p>
            相関がほとんど無い、という結果も発見です。「関係があると思っていた2つが、実は関係していなかった」という結論は、思い込みを正す材料になります。
          </p>

          <h3 style={{ marginTop: 24 }}>都道府県別の一覧（{x.title}の偏差値が高い順）</h3>
          <p>
            偏差値は平均50・標準偏差10で、値の大きさだけを表します。大きいことが良い・悪いを意味するものではありません。
          </p>
          <table className="dm-table">
            <thead>
              <tr>
                <th>都道府県</th>
                <th className="dm-num">
                  {x.title}（{x.unit}）
                </th>
                <th className="dm-num" style={{ width: 90 }}>
                  {x.title}の偏差値
                </th>
                <th className="dm-num">
                  {y.title}（{y.unit}）
                </th>
                <th className="dm-num" style={{ width: 90 }}>
                  {y.title}の偏差値
                </th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map((r) => (
                <tr key={r.code}>
                  <td>{r.name}</td>
                  <td className="dm-num dm-mono">{r.x.toLocaleString()}</td>
                  <td className="dm-num dm-mono">{r.devX !== null ? r.devX.toFixed(1) : "-"}</td>
                  <td className="dm-num dm-mono">{r.y.toLocaleString()}</td>
                  <td className="dm-num dm-mono">{r.devY !== null ? r.devY.toFixed(1) : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p style={{ color: "var(--dm-muted)" }}>相関係数を計算できませんでした。</p>
      )}
    </div>
  );
}
