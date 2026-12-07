"use client";

import { useMemo, useState } from "react";
import { TrendChart } from "@/components/TrendChart";

export interface AreaSeries {
  areaCode: string;
  areaName: string;
  series: { year: number; value: number }[];
}

/**
 * ダッシュボードの「推移」セクション用。
 * 都道府県を選ぶと、その県の推移グラフと「最初→最新」の変化（差と変化率）を出す。
 * 「この指標はどう変わってきたか」「うちの県はどうなっているか」という読者の問いに、
 * 最新年のスナップショットだけでは答えられないため。
 */
export function TrendExplorer({
  data,
  unit,
  defaultAreaCode
}: {
  data: AreaSeries[];
  unit: string;
  defaultAreaCode?: string;
}) {
  const areas = useMemo(
    () => data.filter((d) => d.series.length > 1),
    [data]
  );
  const [areaCode, setAreaCode] = useState(
    defaultAreaCode && areas.some((a) => a.areaCode === defaultAreaCode)
      ? defaultAreaCode
      : areas[0]?.areaCode ?? ""
  );
  const selected = areas.find((a) => a.areaCode === areaCode) ?? areas[0];

  if (!selected) {
    return <p style={{ color: "var(--dm-muted)" }}>推移データがありません。</p>;
  }

  const first = selected.series[0];
  const last = selected.series[selected.series.length - 1];
  const change = last.value - first.value;
  const pct = first.value !== 0 ? (change / Math.abs(first.value)) * 100 : null;
  const sign = change > 0 ? "+" : "";

  return (
    <div>
      <label style={{ display: "block", marginBottom: 8 }}>
        都道府県を選ぶ：{" "}
        <select
          value={selected.areaCode}
          onChange={(e) => setAreaCode(e.target.value)}
          style={{ fontSize: 15, padding: "4px 8px" }}
        >
          {areas.map((a) => (
            <option key={a.areaCode} value={a.areaCode}>
              {a.areaName}
            </option>
          ))}
        </select>
      </label>
      <TrendChart data={selected.series} unit={unit} />
      <p className="dm-doc-updated" style={{ marginTop: 8 }}>
        {selected.areaName}は{first.year}年の{first.value.toLocaleString()}
        {unit}から{last.year}年の{last.value.toLocaleString()}
        {unit}へ、{change >= 0 ? "増加" : "減少"}しました（差{sign}
        {change.toLocaleString()}
        {unit}
        {pct !== null && `、${sign}${pct.toFixed(1)}%`}）。年は出典の公表年に基づきます。
      </p>
    </div>
  );
}
