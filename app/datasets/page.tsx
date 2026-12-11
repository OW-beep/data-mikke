import Link from "next/link";
import { DATASET_LIST } from "@/datasets";
import { getCategoryColor } from "@/lib/categoryColors";
import { loadDataset } from "@/lib/loadData";

export const metadata = {
  title: "データ一覧",
  description: "データみっけが掲載している全ての統計データセットの一覧。カテゴリ別にまとめています。"
};

export default async function DatasetsIndexPage() {
  const categories = Array.from(new Set(DATASET_LIST.map((d) => d.category)));

  // 各データセットの最新年（データの鮮度が分かるよう一覧に表示する）
  const latestYearById = new Map<string, number | null>();
  await Promise.all(
    DATASET_LIST.map(async (d) => {
      const points = await loadDataset(d.id);
      latestYearById.set(
        d.id,
        points.length > 0 ? Math.max(...points.map((p) => p.year)) : null
      );
    })
  );

  return (
    <div>
      <p className="dm-eyebrow">Datasets</p>
      <h1>データ一覧</h1>
      <p className="dm-lede">
        掲載している統計データセットの一覧です。カテゴリごとにまとめています。
        「最新年」は、そのデータセットに収録している最も新しい参照年です（調査によって更新の間隔が異なります）。
      </p>

      {categories.map((category) => {
        const color = getCategoryColor(category);
        return (
          <div key={category} id={category} style={{ marginTop: 32, scrollMarginTop: 80 }}>
            <h2 style={{ color }}>{category}</h2>
            <div className="dm-grid">
              {DATASET_LIST.filter((d) => d.category === category).map((d) => (
                <div key={d.id} className="dm-card" style={{ borderTopColor: color }}>
                  <p className="dm-card-eyebrow" style={{ color }}>
                    {d.source}
                    {latestYearById.get(d.id) ? ` ／ 最新年: ${latestYearById.get(d.id)}年` : ""}
                  </p>
                  <h3>
                    <Link href={`/dashboard/${d.id}`}>{d.title}</Link>
                  </h3>
                  <p className="dm-card-meta">{d.description}</p>
                  <div className="dm-card-links">
                    <Link href={`/dashboard/${d.id}`}>ダッシュボード</Link>
                    {d.ranking && <Link href={`/ranking/${d.id}`}>ランキング</Link>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
