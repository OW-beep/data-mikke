import { DATASET_LIST } from "@/datasets";
import { loadDataset, latestByArea } from "@/lib/loadData";
import { PREFECTURES } from "@/lib/prefectures";
import { CorrelationTool } from "@/components/CorrelationTool";

export const metadata = {
  title: "相関ツール｜2つの指標の関係を47都道府県で調べる",
  description:
    "好きな2つの指標を選んで、47都道府県の散布図と相関係数をその場で計算します。偏差値つきの一覧表と、相関と因果の違いの解説つき。"
};

export default async function CorrelationToolPage() {
  const datasets = (
    await Promise.all(
      DATASET_LIST.map(async (d) => {
        const latest = latestByArea(await loadDataset(d.id));
        if (latest.length < 3) return null;
        const year = Math.max(...latest.map((p) => p.year));
        return {
          id: d.id,
          title: d.title,
          unit: d.unit,
          category: d.category,
          year,
          values: Object.fromEntries(latest.map((p) => [p.areaCode, p.value]))
        };
      })
    )
  ).filter((d): d is NonNullable<typeof d> => d !== null);

  return (
    <div>
      <p className="dm-eyebrow">ツール</p>
      <h1>相関ツール｜2つの指標の関係を調べる</h1>
      <p className="dm-lede">
        気になる2つの指標を選ぶと、47都道府県の散布図と相関係数をその場で計算します。「塩分が多い県は寿命が短いのか」「所得が高い県は持ち家率が高いのか」——そんな疑問を、記事を読むのではなく自分の手で確かめられます。数値はすべて
        <a href="/datasets">データ一覧</a>
        にある各データセットから、その場で取得しています。
      </p>
      <CorrelationTool datasets={datasets} prefectures={PREFECTURES} />
      <p className="dm-doc-updated" style={{ marginTop: 24 }}>
        ※ 計算に使うのは各指標の最新年の値です。指標によって最新年が違う場合は、その旨を表示しています。出典は各データセットの
        <a href="/datasets">データ一覧</a>
        をご覧ください。
      </p>
    </div>
  );
}
