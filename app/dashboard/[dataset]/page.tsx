import Link from "next/link";
import { notFound } from "next/navigation";
import { getDataset, DATASET_LIST } from "@/datasets";
import { loadDataset, latestByArea, rankDescending, seriesForArea } from "@/lib/loadData";
import { TrendExplorer } from "@/components/TrendExplorer";
import { RankingBarChart } from "@/components/RankingBarChart";
import { findPrefectureByCode } from "@/lib/prefectures";
import { buildRankingInsight } from "@/lib/stats";

export function generateStaticParams() {
  return DATASET_LIST.map((d) => ({ dataset: d.id }));
}

export function generateMetadata({ params }: { params: { dataset: string } }) {
  const dataset = getDataset(params.dataset);
  if (!dataset) return {};
  return {
    title: dataset.seo?.dashboardTitle ?? `${dataset.title}の統計データ・都道府県別ダッシュボード`,
    description:
      dataset.seo?.dashboardDescription ??
      `${dataset.description ?? dataset.title} 出典: ${dataset.source}（${dataset.frequency}）。都道府県別の推移・上位ランキングを掲載。`,
    // 解説記事・都道府県ページに評価を集中させるため、当面は検索エンジンにインデックスさせない。
    // ページ自体は残し、記事からのリンク経由で閲覧できる状態は維持する。
    robots: { index: false, follow: true }
  };
}

export default async function DashboardPage({ params }: { params: { dataset: string } }) {
  const dataset = getDataset(params.dataset);
  if (!dataset) notFound();

  const points = await loadDataset(dataset.id);
  const latest = latestByArea(points);
  const ranked = rankDescending(latest);
  const top5 = ranked.slice(0, 5);

  const total = latest.reduce((sum, p) => sum + p.value, 0);
  const topArea = ranked[0];
  const insight = buildRankingInsight(ranked, dataset.unit);

  // 推移グラフ：複数年分のデータがある指標だけに付ける。
  // 1年分しかない指標は推移が存在しないため、グラフを作らず、その旨を明記する。
  const years = new Set(points.map((p) => p.year));
  const hasTrend = years.size > 1;
  const latestYear = points.length > 0 ? Math.max(...points.map((p) => p.year)) : null;
  const seriesByArea = Array.from(
    new Map(points.map((p) => [p.areaCode, p.areaName])).entries()
  )
    .map(([areaCode, areaName]) => ({
      areaCode,
      areaName,
      series: seriesForArea(points, areaCode).map((p) => ({ year: p.year, value: p.value }))
    }))
    .filter((a) => a.series.length > 1);

  return (
    <div>
      <p className="dm-eyebrow">{dataset.category}</p>
      <h1>{dataset.title}</h1>
      <p className="dm-lede">
        {dataset.description} 出典: {dataset.source}（{dataset.frequency}）
      </p>
      {insight && <p className="dm-insight">{insight}</p>}

      <div className="dm-stat-row">
        <div className="dm-stat">
          <div className="dm-stat-label">都道府県合計</div>
          <div className="dm-stat-value dm-mono">
            {total.toLocaleString()}
            <span className="dm-stat-unit">{dataset.unit}</span>
          </div>
        </div>
        <div className="dm-stat">
          <div className="dm-stat-label">最大: {topArea?.areaName ?? "-"}</div>
          <div className="dm-stat-value dm-mono">
            {topArea?.value.toLocaleString() ?? "-"}
            <span className="dm-stat-unit">{dataset.unit}</span>
          </div>
        </div>
      </div>

      {dataset.chart === "line" ? (
        <>
          <h2>推移</h2>
          <p>
            都道府県を選ぶと、その県の推移が見られます。全国1位の県だけでなく、自分の県がどう変わってきたかを知りたい人のためのグラフです。
          </p>
          <TrendExplorer data={seriesByArea} unit={dataset.unit} defaultAreaCode={topArea?.areaCode} />
        </>
      ) : (
        <>
          <h2>上位10位（{dataset.frequency === "年1回" ? `${topArea?.year ?? "-"}年` : "最新"}）</h2>
          <RankingBarChart
            data={ranked.slice(0, 10).map((p) => ({ areaName: p.areaName, value: p.value }))}
            unit={dataset.unit}
          />
          {hasTrend ? (
            <>
              <h2 style={{ marginTop: 40 }}>推移</h2>
              <p>
                都道府県を選ぶと、その県の推移が見られます。全国1位の県だけでなく、自分の県がどう変わってきたかを知りたい人のためのグラフです。
              </p>
              <TrendExplorer data={seriesByArea} unit={dataset.unit} defaultAreaCode={topArea?.areaCode} />
            </>
          ) : (
            <p className="dm-doc-updated" style={{ marginTop: 16 }}>
              この指標は{latestYear}年のみのデータのため、推移グラフはありません。出典: {dataset.source}（
              {dataset.frequency}）。
            </p>
          )}
        </>
      )}

      <h2 style={{ marginTop: 40 }}>上位5位</h2>
      <table className="dm-table">
        <tbody>
          {top5.map((p, i) => (
            <tr key={p.areaCode}>
              <td style={{ width: 36 }}>
                <span className={`dm-rank ${i === 0 ? "top" : ""}`}>{i + 1}</span>
              </td>
              <td>
                <Link href={`/prefecture/${findPrefectureByCode(p.areaCode)?.slug ?? p.areaCode}`}>
                  {p.areaName}
                </Link>
              </td>
              <td className="dm-num dm-mono">
                {p.value.toLocaleString()} {dataset.unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {dataset.ranking && (
        <div className="dm-back-link">
          <Link href={`/ranking/${dataset.id}`}>全国ランキングを見る →</Link>
        </div>
      )}
      <div className="dm-back-link">
        <Link href={`/api/${dataset.id}/csv`}>CSV形式でダウンロード →</Link>
      </div>
    </div>
  );
}
