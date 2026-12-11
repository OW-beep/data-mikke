import Link from "next/link";
import { notFound } from "next/navigation";
import { DATASET_LIST, getDataset } from "@/datasets";
import { loadDataset, latestByArea, seriesForArea, rankDescending } from "@/lib/loadData";
import { PREFECTURES, findPrefectureBySlug } from "@/lib/prefectures";
import { COMPOSITE_METRICS, compositeComment } from "@/lib/composite";
import { median, mean, standardDeviation, deviationValue } from "@/lib/stats";
import { buildPrefectureGuide, type GuideDatum } from "@/lib/prefectureGuide";
import { PREFECTURE_NOTES } from "@/lib/prefectureNotes";
import { TrendChart } from "@/components/TrendChart";
import { searchRakutenItems } from "@/lib/rakuten";
import { RakutenProductCard } from "@/components/RakutenProductCard";

export function generateStaticParams() {
  return PREFECTURES.map((p) => ({ pref: p.slug }));
}

export async function generateMetadata({ params }: { params: { pref: string } }) {
  const prefecture = findPrefectureBySlug(params.pref);
  if (!prefecture) return {};

  // 検索結果のスニペットに「全国◯位」の具体的な数字を出して、クリックされやすくする（CTR改善）。
  // 見出しに使う指標は、物価トリビア（バナナ・りんご等）を除いた意味のある指標に限定する。
  // generateMetadata はビルド時に実行されるので、動的な値を入れてもデプロイのたびに最新化される。
  const headline = await Promise.all(
    HEADLINE_IDS.map(async (id) => {
      const ranked = rankDescending(latestByArea(await loadDataset(id)));
      const idx = ranked.findIndex((p) => p.areaCode === prefecture.code);
      if (idx === -1) return null;
      const dataset = getDataset(id);
      const point = ranked[idx];
      return { id, title: dataset?.title ?? id, rank: idx + 1, value: point.value, year: point.year };
    })
  );
  const valid = headline.filter((h): h is NonNullable<typeof h> => h !== null);
  // 順位が良い（10位以内）指標を最大2つ、タイトル用に選ぶ
  const top = valid
    .filter((h) => h.rank <= 10)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 2);
  const pop = valid.find((h) => h.id === "population");

  const topText = top.map((h) => `${h.title}全国${h.rank}位`).join("・");
  const title = pop
    ? `${prefecture.name}の統計｜人口${formatPopulation(pop.value)}・${topText}`
    : `${prefecture.name}の統計データ一覧｜人口・年収・物価・家賃を全国順位で比較`;

  const popText = pop
    ? `人口${formatPopulation(pop.value)}（${pop.year}年・全国${pop.rank}位）、`
    : "";
  const description =
    `${prefecture.name}の統計データ。${popText}` +
    (top.length > 0 ? `${topText}など` : "") +
    `78指標を全国順位・出典・参照年つきで掲載しています。`;

  // OGPもページ固有にする（未指定だとサイト共通のタイトル・説明が共有時に出る）。
  return { title, description, openGraph: { title, description } };
}

// 見出しに使う指標（物価の品目別価格は除く）。順位は降順＝値が大きいほど1位。
const HEADLINE_IDS = [
  "population", "density", "area", "forest", "sunshine",
  "income", "agingRatio", "childrenRatio", "salary", "minimumWage",
  "lifeExpectancyFemale", "lifeExpectancyMale",
] as const;

function formatPopulation(value: number): string {
  const man = value / 10000;
  const rounded = Math.round(man * 10) / 10;
  return `${rounded}万人`;
}

export default async function PrefecturePage({ params }: { params: { pref: string } }) {
  const prefecture = findPrefectureBySlug(params.pref);
  if (!prefecture) notFound();

  const rakutenItems = await searchRakutenItems("引っ越し ダンボール");

  const rows = await Promise.all(
    DATASET_LIST.map(async (dataset) => {
      const points = await loadDataset(dataset.id);
      const latestAll = latestByArea(points);
      const latest = latestAll.find((p) => p.areaCode === prefecture.code);
      const ranked = rankDescending(latestAll);
      const rank = ranked.findIndex((p) => p.areaCode === prefecture.code);
      const benchmark = median(latestAll.map((p) => p.value));
      // 偏差値（平均50・標準偏差10）。単位や桁数が違う指標同士でも、
      // 「全国平均からどれだけ離れているか」を同じ物差しで比べられる。
      // 値の大きさだけを表し、大きいことが良い・悪いを意味しない。
      const values = latestAll.map((p) => p.value);
      const m = mean(values);
      const sd = standardDeviation(values);
      const deviation =
        latest && m !== null && sd !== null ? deviationValue(latest.value, m, sd) : null;
      // 推移グラフは、複数年分のデータがある指標すべてに付ける。
      // 従来は chart==="line" の7指標だけだったが、コンビニエンスストア数と県民所得にも複数年分がある。
      const allSeries = seriesForArea(points, prefecture.code).map((p) => ({
        year: p.year,
        value: p.value
      }));
      const series = allSeries.length > 1 ? allSeries : [];
      return { dataset, latest, benchmark, rank: rank === -1 ? null : rank + 1, series, deviation };
    })
  );

  const rowByDatasetId = new Map(rows.map((r) => [r.dataset.id, r]));

  const composite = COMPOSITE_METRICS.map((m) => {
    const row = rowByDatasetId.get(m.datasetId);
    const dataset = getDataset(m.datasetId);
    if (!row?.latest || row.benchmark === null || !dataset) return null;
    const favorable = m.direction === "up" ? row.latest.value > row.benchmark : row.latest.value < row.benchmark;
    return { title: dataset.title, favorable };
  }).filter((c): c is { title: string; favorable: boolean } => c !== null);

  const compositeScore = composite.filter((c) => c.favorable).length;
  const compositeTotal = composite.length;

  // 全指標の中で最も順位が高い/低い指標を実データから特定し、都道府県ごとに固有の一文を生成する。
  // ただし生活費指数は「値が小さいほど物価が安い＝良い」指標で、降順ランキングの順位をそのまま
  // 強み・弱みとして語ると逆の意味になってしまうため、この一文の対象からは除外し、
  // 専用の物価サマリー（下部）で安い順の順位を示す。
  // リード文の「最も高い/低い順位」は、物価の品目別価格と当サイト独自の合成指数を除いた
  // 意味のある指標から選ぶ（タイトルの見出し選びと同じ考え方）。品目別価格が1位だと
  // 「バナナ小売価格全国1位」のような冒頭文になり、統計ページとしての第一印象と
  // 検索スニペットを損なうため。costIndexは従来どおり除外。
  const LEDE_EXCLUDE_IDS = new Set([
    "bananaPrice", "applePrice", "onionPrice", "cabbagePrice", "eggPrice",
    "milkPrice", "porkPrice", "beefPrice", "ricePrice", "ramenPrice",
    "coffeePrice", "breadPrice", "barberFee", "cleaningFee",
    "livability", "urbanityIndex", "monozukuriIndex", "healthScore"
  ]);
  const rankedRows = rows.filter(
    (r) => r.rank !== null && r.latest !== undefined && r.dataset.id !== "costIndex"
  );
  const ledeRows = rankedRows.filter((r) => !LEDE_EXCLUDE_IDS.has(r.dataset.id));
  const bestRow =
    ledeRows.length > 0 ? ledeRows.reduce((a, b) => (a.rank! < b.rank! ? a : b)) : null;
  const worstRow =
    ledeRows.length > 0 ? ledeRows.reduce((a, b) => (a.rank! > b.rank! ? a : b)) : null;

  const categories = Array.from(new Set(DATASET_LIST.map((d) => d.category)));

  // 物価サマリー用。costIndexは「値が小さいほど物価が安い」ので、
  // 全国順位は降順ランキングではなく昇順（安い順）で数え直す。
  const costIndexPoints = latestByArea(await loadDataset("costIndex"));
  const costIndexAscending = [...costIndexPoints].sort((a, b) => a.value - b.value);
  const costIndexRank = costIndexAscending.findIndex((p) => p.areaCode === prefecture.code);
  const costIndexRow = rowByDatasetId.get("costIndex");
  const costIndexValue = costIndexRow?.latest?.value ?? null;
  const costIndexMedian = costIndexRow?.benchmark ?? null;
  const cheapRank = costIndexRank === -1 ? null : costIndexRank + 1;
  const costIndexTotal = costIndexAscending.length;

  // サマリーに並べる代表的な生活費の指標
  const costHighlightIds = ["rent", "electricityBill", "gasBill", "gasoline"];
  const costHighlights = costHighlightIds
    .map((id) => {
      const row = rowByDatasetId.get(id);
      if (!row?.latest) return null;
      return { title: row.dataset.title, unit: row.dataset.unit, value: row.latest.value };
    })
    .filter((v): v is { title: string; unit: string; value: number } => v !== null);

  // 引っ越し・暮らしを考える人向けの案内（この県の実データから組み立てる）
  const guide = buildPrefectureGuide(prefecture.name, (id): GuideDatum | null => {
    const row = rowByDatasetId.get(id);
    if (!row?.latest || row.benchmark === null || row.rank === null) return null;
    return { value: row.latest.value, benchmark: row.benchmark, rank: row.rank, year: row.latest.year };
  });

  // この県の「強み・弱み」の一覧。リード文で挙げた最上位・最下位だけでなく、
  // 上位5指標と下位3指標を値・年・全国中央値つきで並べる。品目別価格と独自指数は
  // リード文と同じ除外条件で除く。順位は47都道府県中の順位。
  const topRows = [...ledeRows].sort((a, b) => a.rank! - b.rank!).slice(0, 5);
  const bottomRows = [...ledeRows].sort((a, b) => b.rank! - a.rank!).slice(0, 3);

  // 「比べる」導線：東京都・大阪府・愛知県を基準に、自県以外の2県への深いリンクを作る。
  // /compare?a=<slug>&b=<slug> は CompareClient がマウント時に反映する。
  const rivals = PREFECTURES.filter(
    (p) => ["tokyo", "osaka", "aichi"].includes(p.slug) && p.slug !== prefecture.slug
  ).slice(0, 2);

  return (
    <div>
      <p className="dm-eyebrow">都道府県ページ</p>
      <h1>{prefecture.name}の統計データ</h1>

      {bestRow && worstRow && bestRow.dataset.id !== worstRow.dataset.id && (
        <p className="dm-lede">
          当サイトが掲載する{rankedRows.length}指標のうち、物価の品目別価格や当サイト独自の指数を除いた主要な指標で見ると、{prefecture.name}
          が全国で最も高い順位にあるのは「{bestRow.dataset.title}」（全国{bestRow.rank!}位）、
          逆に最も低い順位にあるのは「{worstRow.dataset.title}」（全国{worstRow.rank!}位）です。
        </p>
      )}

      {PREFECTURE_NOTES[prefecture.slug] && (
        <section style={{ marginTop: 24 }} aria-label="この県の数字の読みどころ">
          <h2>{prefecture.name}の数字の読みどころ</h2>
          {PREFECTURE_NOTES[prefecture.slug].map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="dm-doc-updated">
            ※ 運営者がこの県向けに書いた解説です。数値の参照年は文中に明記しています。
            指標ごとの最新年は、下の表の「年」欄で確認できます。
          </p>
        </section>
      )}

      {compositeTotal > 0 && (
        <>
          <div className="dm-composite">
            <div className="dm-composite-score">
              {compositeScore}
              <span> / {compositeTotal}</span>
            </div>
            <div className="dm-composite-body">
              <p>
                <strong>{prefecture.name}の総合力スコア</strong> — 県民所得・人口10万人あたり病院数・持ち家比率・年少人口割合・高齢化率の5指標のうち、全国の中央値より良い方向にある指標の数です。
              </p>
              <p style={{ marginTop: 6 }}>{compositeComment(compositeScore, compositeTotal)}</p>
              <div className="dm-composite-tags">
                {composite.map((c) => (
                  <span key={c.title} className={`dm-composite-tag ${c.favorable ? "dm-tag-up" : "dm-tag-down"}`}>
                    {c.favorable ? "◎" : "△"} {c.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="dm-doc-updated">
            ※ 当サイトが独自に定義した簡易的な集計であり、学術的な評価指標ではありません。詳しくは
            <Link href="/articles/prefecture-composite-score-explained">解説記事</Link>
            をご覧ください。
          </p>
        </>
      )}

      {cheapRank !== null && costIndexValue !== null && (
        <>
          <div className="dm-composite" style={{ marginTop: 16 }}>
            <div className="dm-composite-score">
              {cheapRank}
              <span> / {costIndexTotal}</span>
            </div>
            <div className="dm-composite-body">
              <p>
                <strong>{prefecture.name}の物価</strong> — 家賃・電気代・ガソリン・食料品など19品目を合計した
                <Link href="/dashboard/costIndex">生活費指数</Link>
                は{costIndexValue.toLocaleString()}円で、物価が<strong>安い順で全国{cheapRank}位</strong>です
                {costIndexMedian !== null &&
                  `（全国の中央値は${Math.round(costIndexMedian).toLocaleString()}円）`}
                。
              </p>
              {costHighlights.length > 0 && (
                <div className="dm-composite-tags">
                  {costHighlights.map((h) => (
                    <span key={h.title} className="dm-composite-tag">
                      {h.title} {h.value.toLocaleString()}
                      {h.unit}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="dm-doc-updated">
            ※ 月額の品目と単発の品目が混在した簡易的な指数で、実際の月間生活費そのものではありません。
            <Link href="/ranking/costIndex">物価が安い県ランキング</Link>で全国の並びを確認できます。
          </p>
        </>
      )}

      {topRows.length > 0 && (
        <section style={{ marginTop: 32 }}>
          <h2>{prefecture.name}の全国順位 — 上位の指標と下位の指標</h2>
          <p>
            掲載している{rankedRows.length}指標のうち、物価の品目別価格や当サイト独自の指数を除いた主要な指標で、
            {prefecture.name}が全国で上位にある指標と、下位にある指標です。順位は47都道府県中の順位で、
            中央値は47都道府県の中央値です。
          </p>
          <h3 style={{ marginTop: 16 }}>全国で上位の指標</h3>
          <table className="dm-table" style={{ marginTop: 12 }}>
            <thead>
              <tr>
                <th>指標</th>
                <th className="dm-num">値</th>
                <th className="dm-num" style={{ width: 70 }}>年</th>
                <th className="dm-num" style={{ width: 90 }}>全国順位</th>
                <th className="dm-num">全国中央値</th>
                <th className="dm-num" style={{ width: 80 }}>偏差値</th>
              </tr>
            </thead>
            <tbody>
              {topRows.map((r) => (
                <tr key={r.dataset.id}>
                  <td>
                    <Link href={`/dashboard/${r.dataset.id}`}>{r.dataset.title}</Link>
                  </td>
                  <td className="dm-num dm-mono">
                    {r.latest ? `${r.latest.value.toLocaleString()} ${r.dataset.unit}` : "データなし"}
                  </td>
                  <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                    {r.latest?.year ?? "-"}
                  </td>
                  <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                    {r.rank ? `${r.rank}位 / 47` : "-"}
                  </td>
                  <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                    {r.benchmark !== null ? `${Math.round(r.benchmark * 100) / 100} ${r.dataset.unit}` : "-"}
                  </td>
                  <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                    {r.deviation !== null ? r.deviation.toFixed(1) : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bottomRows.length > 0 && topRows[0].dataset.id !== bottomRows[0].dataset.id && (
            <>
              <h3 style={{ marginTop: 24 }}>全国で下位の指標</h3>
              <table className="dm-table" style={{ marginTop: 12 }}>
                <thead>
                  <tr>
                    <th>指標</th>
                    <th className="dm-num">値</th>
                    <th className="dm-num" style={{ width: 70 }}>年</th>
                    <th className="dm-num" style={{ width: 90 }}>全国順位</th>
                    <th className="dm-num">全国中央値</th>
                    <th className="dm-num" style={{ width: 80 }}>偏差値</th>
                  </tr>
                </thead>
                <tbody>
                  {bottomRows.map((r) => (
                    <tr key={r.dataset.id}>
                      <td>
                        <Link href={`/dashboard/${r.dataset.id}`}>{r.dataset.title}</Link>
                      </td>
                      <td className="dm-num dm-mono">
                        {r.latest ? `${r.latest.value.toLocaleString()} ${r.dataset.unit}` : "データなし"}
                      </td>
                      <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                        {r.latest?.year ?? "-"}
                      </td>
                      <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                        {r.rank ? `${r.rank}位 / 47` : "-"}
                      </td>
                      <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                        {r.benchmark !== null ? `${Math.round(r.benchmark * 100) / 100} ${r.dataset.unit}` : "-"}
                      </td>
                      <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                        {r.deviation !== null ? r.deviation.toFixed(1) : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          <p className="dm-doc-updated" style={{ marginTop: 8 }}>
            ※ 順位は値が大きいほど1位で、「上位」が良い・悪いを意味するものではありません。犯罪発生率のように、値が小さいほうが望ましい指標も含まれます。
            生活費指数のように「値が小さいほど良い」指標は、この一覧の対象から除いています。
            偏差値は平均50・標準偏差10で、値の大きさだけを表します。大きいことが良い・悪いを意味するものではありません。
            全指標の一覧は、下のカテゴリ別の一覧表で確認できます。
          </p>
        </section>
      )}

      {guide.length > 0 && (
        <section style={{ marginTop: 32 }} id="guide">
          <h2>{prefecture.name}への引っ越し・暮らしを考える人へ</h2>
          <p className="dm-doc-updated" style={{ marginTop: 4 }}>
            下の数字は、県単位の目安です。決める前に、候補の市区町村で確かめてください。2つの県を並べて比べたいときは、
            <Link href="/tools/kurashi">くらしデータツール</Link>が使えます。
          </p>
          {guide.map((g) => (
            <div key={g.heading} className="dm-card" style={{ marginTop: 12 }}>
              <h3 style={{ marginTop: 0 }}>{g.heading}</h3>
              <p>{g.text}</p>
              <p className="dm-doc-updated" style={{ marginTop: 8 }}>
                関連：
                {g.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && "、"}
                    <Link href={l.href}>{l.label}</Link>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 2つの県を比べる導線：検索→都道府県ページ→比較ツール */}
      <section style={{ marginTop: 32 }}>
        <h2>{prefecture.name}を他の県と比べる</h2>
        <p>
          数字だけでは決められないときは、2つの県を全指標で並べて比べられます。{prefecture.name}
          とよく比べられる県へのリンクを用意しました。
        </p>
        <p>
          {rivals.map((r, i) => (
            <span key={r.slug}>
              {i > 0 && "、"}
              <Link href={`/compare?a=${prefecture.slug}&b=${r.slug}`}>
                {prefecture.name}と{r.name}を比べる
              </Link>
            </span>
          ))}
          、<Link href="/compare">都道府県を比べる（自由に選ぶ） →</Link>
        </p>
      </section>

      {categories.map((category) => (
        <div key={category} style={{ marginTop: 32 }}>
          <h2>{category}</h2>
          <table className="dm-table" style={{ marginTop: 12 }}>
            <thead>
              <tr>
                <th>指標</th>
                <th className="dm-num">値</th>
                <th className="dm-num" style={{ width: 70 }}>
                  年
                </th>
                <th className="dm-num" style={{ width: 90 }}>
                  全国順位
                </th>
                <th className="dm-num" style={{ width: 80 }}>
                  偏差値
                </th>
              </tr>
            </thead>
            <tbody>
              {rows
                .filter((r) => r.dataset.category === category)
                .map(({ dataset, latest, rank, deviation }) => (
                  <tr key={dataset.id}>
                    <td>
                      <Link href={`/dashboard/${dataset.id}`}>{dataset.title}</Link>
                    </td>
                    <td className="dm-num dm-mono">
                      {latest ? `${latest.value.toLocaleString()} ${dataset.unit}` : "データなし"}
                    </td>
                    <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                      {latest?.year ?? "-"}
                    </td>
                    <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                      {rank ? `${rank}位 / 47` : "-"}
                    </td>
                    <td className="dm-num dm-mono" style={{ color: "var(--dm-muted)" }}>
                      {deviation !== null ? deviation.toFixed(1) : "-"}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ))}

      {rows.some((r) => r.series.length > 1) && (
        <div style={{ marginTop: 40 }}>
          <h2>推移グラフ</h2>
          <p>
            複数年分のデータがある指標だけを表示しています。1年分しかない指標には推移グラフはありません。
          </p>
          <div className="dm-chart-grid">
            {rows
              .filter((r) => r.series.length > 1)
              .map(({ dataset, series }) => (
                <div key={dataset.id} className="dm-chart-card">
                  <h3>{dataset.title}</h3>
                  <TrendChart data={series} unit={dataset.unit} height={200} />
                </div>
              ))}
          </div>
        </div>
      )}

      {rakutenItems && rakutenItems.length > 0 && (
        <RakutenProductCard heading={`${prefecture.name}での新生活・引っ越しの準備に`} items={rakutenItems} />
      )}
    </div>
  );
}
