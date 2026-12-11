import { ARTICLE_LIST, getArticle } from "@/articles";
import type { Article } from "@/articles/types";

/**
 * テーマ別ガイド（ハブ）の定義。記事はスラッグで指定する。
 * 記事を増やしたら、該当するテーマにスラッグを足すだけで、ハブ・記事末尾の導線・サイトマップに反映される。
 * 存在しないスラッグや、検索対象外（noindex）の記事は、表示側で自動的に除外される。
 */
export type Topic = {
  slug: string; // /topics/[slug]
  title: string;
  short: string; // カード用の短い説明
  lead: string; // ハブ冒頭の説明
  /** このテーマで分かったこと（記事の数字をもとにした要点）。トピックページの冒頭に表示する */
  findings?: string[];
  slugs: string[];
};

export const TOPICS: Topic[] = [
  {
    slug: "population",
    title: "人口・社会",
    short: "人口密度・高齢化・出生率・婚姻・離婚・治安",
    lead: "人口や人口密度、高齢化率、出生率、婚姻率、離婚率、犯罪発生率など、都道府県の「人」にまつわる数字を集めたテーマです。人口の大小だけでなく、割合や密度に直して読むと、地域の姿が変わって見えます。",
    findings: [
      "人口密度の1位は東京都6,471.4人/km²で、最下位の北海道の約102倍です（2025年国勢調査）。",
      "出生率は1位の沖縄県1.54と最下位の東京都0.96の差がわずか1.6倍で、47都道府県の差は小さいほうです。",
      "子どもの割合は1位の沖縄県15.3%に対し、最下位の秋田県は8.5%です。",
      "高齢化率のトップは秋田県39.5%で、東京都22.7%の1.74倍です（2024年）。",
    ],
    slugs: [
      "population-ranking-how-to-read",
      "population-density-ranking-all-47-prefectures-2020",
      "population-density-meaning",
      "population-density-correlates-income-crime-homeownership",
      "aging-ratio-top-prefectures",
      "birthrate-smallest-gap-okinawa-tokyo",
      "divorce-rate-regional-gap",
      "marriage-rate-regional-gap",
      "homeownership-rate-gap",
      "crime-rate-urban-rural-gap",
      "population-does-not-equal-convenience-per-capita-lesson"
    ]
  },
  {
    slug: "money",
    title: "所得・賃金・お金",
    short: "県民所得・平均年収・最低賃金・貯蓄",
    lead: "県民所得と平均年収の違い、最低賃金、貯蓄額など、お金にまつわる地域差のテーマです。似た言葉でも統計上の定義が異なるため、何を測った数字なのかを確かめながら読みます。",
    findings: [
      "県民所得は1位の東京都6,368千円に対し、最下位の沖縄県は2,315千円で、2.75倍の差があります（2022年度）。",
      "奈良県の平均年収は483.9万円で全国9位ですが、県民所得では39位まで下がります。通勤先の県で稼ぐ人が多いためです。",
      "最低賃金を生活費で割った実質では、額面1位の東京都が11位に下がり、1位は大阪府です（2026年度）。",
      "貯蓄額の1位は東京都ではなく愛知県で、所得1位の東京都は8位です。",
    ],
    slugs: [
      "compare-work-locations-beyond-minimum-wage",
      "income-ranking-caution",
      "salary-vs-income-nara-commuter-effect",
      "kinki-salary-income-comparison-nara-osaka-shiga",
      "savings-income-gap-aichi-beats-tokyo",
      "minimum-wage-real-value-ranking",
      "minimum-wage-urbanization-axis-salary-rent-car",
      "agriculture-fisheries-income-stereotype-busted"
    ]
  },
  {
    slug: "food-prices",
    title: "食品・外食の価格",
    short: "米・肉・パン・卵・牛乳・ラーメン・コーヒー",
    lead: "米や肉、パン、卵、牛乳、外食のラーメンやコーヒーなど、身近な食品の価格の地域差を集めたテーマです。調査店舗の範囲や単位に注意しながら、県ごとの違いを見ます。",
    findings: [
      "米が安いのは産地の県で、青森県と岡山県では5kgで1,000円の差があります。",
      "ラーメン（中華そば）の価格は1位の沖縄県831円に対し、最下位の宮城県は523円です。",
      "喫茶店のコーヒー価格は1位の宮崎県610円に対し、最下位の香川県は367円で、243円の差があります。",
      "食パン・卵・牛乳の3品の合計は、沖縄県1,409円が最高、秋田県926円が最安です。",
    ],
    slugs: [
      "food-cost-check-steps-when-prices-rise",
      "food-price-hike-september-2026-cost-index-gap",
      "rice-price-producing-region-gap",
      "rice-price-reversal-2026-oversupply",
      "beef-pork-price-ranking-okinawa-miyazaki-fukui",
      "bread-egg-milk-price-okinawa-akita",
      "ramen-price-ranking-okinawa-highest-miyagi-lowest",
      "coffee-price-ranking-miyazaki-highest-kagawa-lowest",
      "vegetable-price-and-intake"
    ]
  },
  {
    slug: "living-costs",
    title: "家賃・光熱費・移動",
    short: "家賃・電気・ガス・ガソリン・自動車",
    lead: "家賃、電気代、ガス代、ガソリン価格、自動車の保有など、暮らしの固定費にまつわる地域差のテーマです。料金が県ではなく事業者の区域で決まる場合など、数字の背景も確認します。",
    findings: [
      "月の電気代は北海道電力エリア16,919円に対し、関西電力エリア12,124円で、年間57,540円の差があります（2025年）。",
      "1坪あたり家賃は東京都8,806円に対し、青森県は3,163円で、約18坪の住まいなら月に約10万円の差になります。",
      "ガソリン価格は1位の鹿児島県191円に対し、最下位の岩手県は170円です。",
      "家賃が高い県ほど車を持っていない傾向があり、家賃と自動車所有数量の相関係数は-0.80です。",
    ],
    slugs: [
      "electricity-cost-review-steps-check-before-switching",
      "relocation-compare-two-prefectures-3-steps",
      "rent-affordability-regression-residual-ranking",
      "rent-vs-car-ownership",
      "electricity-bill-by-utility-company-not-prefecture",
      "electricity-bill-annual-gap-hokkaido-kansai",
      "electricity-per-capita-lifestyle-clues",
      "gas-bill-income-regressive",
      "gasoline-price-ranking-2026-tax-cut",
      "car-ownership-tokyo-lowest-rural-highest",
      "suit-dry-cleaning-price-niigata-kumamoto",
      "barber-fee-ranking-kagawa-highest-okinawa-lowest",
      "water-bill-ranking-nagasaki-highest-aichi-lowest"
    ]
  },
  {
    slug: "health",
    title: "健康・医療",
    short: "平均寿命1位は岡山県・医師数は西高東低",
    lead: "女性の平均寿命は岡山県88.29歳が1位、医師数は西高東低。医師数や病院数、平均寿命、食塩・歩数などの生活習慣を扱うテーマです。都道府県の平均値どうしの関係は、個人の健康への影響を示すものではないことに注意して読みます。",
    findings: [
      "女性の平均寿命は1位の岡山県88.29歳に対し、最下位の青森県は86.33歳です。",
      "医師数は西高東低で、人口10万人あたり医師数が最も多い徳島県304人に対し、最も少ない埼玉県は148.6人です（2010年）。",
      "食塩摂取量が多い県は東北に集中しています。ただし北海道は例外です。",
      "野菜・塩分・歩数・喫煙・BMIのうち、平均寿命と強い関係がある生活習慣は見つかりませんでした。",
    ],
    slugs: [
      "life-expectancy-more-doctors-does-not-mean-longer-life",
      "lifestyle-vs-life-expectancy-no-strong-link",
      "income-life-expectancy-weak-correlation-shiga-nara",
      "doctor-count-west-high-east-low-mystery",
      "nurse-count-income-inverse-relationship",
      "hospital-count-reading-guide",
      "salt-intake-tohoku-concentration",
      "steps-income-urbanization-link",
      "health-score-explained",
      "care-certification-rate-vs-life-expectancy",
      "relocation-children-medical-access-checklist"
    ]
  },
  {
    slug: "industry",
    title: "産業・農業・ものづくり",
    short: "製造業・農業・漁業・酪農・伝統工芸",
    lead: "製造業、米や生乳などの農業、漁業、伝統的工芸品など、地域の産業にまつわるテーマです。総量と、人口や面積あたりの値で、順位が入れ替わることに注目します。",
    findings: [
      "生乳生産量は北海道だけで全国の58%を占め、2位の栃木県との差は12倍です。",
      "米の収穫量は1位の新潟県63.79万トンに対し、人口あたりでは秋田県が1位です。",
      "国指定の伝統的工芸品は、実は東京都が全国最多の23品目です。",
      "工場の平均規模は山口県が東京都の11倍で、同じ「製造業」でも中身が違います。",
    ],
    slugs: [
      "manufacturing-three-ways-tokyo-aichi-yamaguchi",
      "milk-production-hokkaido-half-of-japan",
      "rice-per-capita-akita-hidden-number-one",
      "fish-catch-rice-harvest-coastal-overlap",
      "traditional-crafts-tokyo-niigata-kyoto",
      "rural-infrastructure-area-correlation-onsen-michinoeki-craft"
    ]
  },
  {
    slug: "culture-facilities",
    title: "観光・文化・暮らしの施設",
    short: "文化財・温泉・道の駅・喫茶店・図書館・大学",
    lead: "文化財、温泉、道の駅、喫茶店、図書館、大学、コンビニ、公園、給食施設など、暮らしや観光に関わる施設の数を扱うテーマです。数は人口や面積に左右されるため、割り算した値もあわせて見ます。",
    findings: [
      "国宝の数は1位の東京都293件、2位の京都府242件、3位の奈良県208件です。",
      "温泉地の数は1位の北海道230か所ですが、源泉数のトップは大分県です。",
      "「道の駅」は北海道に128駅ありますが、東京都には1駅しかありません。",
      "コンビニの数は東京都7,154店に対し、鳥取県は257店で、約28倍の差があります。",
    ],
    slugs: [
      "cultural-property-four-ways-to-see-it",
      "national-treasure-ranking-tokyo-top",
      "onsen-count-hokkaido-nagano-niigata",
      "onsen-fewest-prefectures-okinawa-tottori-osaka",
      "michinoeki-hokkaido-vs-tokyo-one-station",
      "cafe-count-nagano-hidden-kingdom",
      "park-area-tokyo-last-hokkaido-first",
      "library-count-access-and-per-capita-trap",
      "university-count-tokyo-concentration-history",
      "convenience-store-tokyo-vs-tottori-28-times",
      "school-lunch-facility-count-tokyo-vs-tottori",
      "kids-friendly-library-park-check-before-moving"
    ]
  },
  {
    slug: "climate-geography",
    title: "気候・自然・地理",
    short: "気温差13.5℃・日照時間1位は埼玉・森林率1位は高知",
    lead: "年平均気温は沖縄県23.7℃と北海道10.2℃で13.5℃の差、年間日照時間の1位は埼玉県2,366時間で沖縄県は42位、森林率の1位は高知県83.8%で最下位の大阪府は30.0%です。気温、日照時間、森林率、面積など、地域の自然条件にまつわるテーマです。",
    findings: [
      "沖縄県と北海道の年平均気温の差は13.5℃です。",
      "年間日照時間の1位は埼玉県2,366時間で、沖縄県は42位です。",
      "森林率は1位の高知県83.8%に対し、最下位の大阪府は30.0%です。",
      "面積は北海道が香川県の44倍です。",
    ],
    slugs: [
      "temperature-okinawa-hokkaido-gap-13-degrees",
      "temperature-salt-park-homeownership-correlation",
      "sunshine-hours-saitama-top-okinawa-low",
      "forest-rate-kochi-vs-osaka",
      "area-hokkaido-44-times-kagawa"
    ]
  },
  {
    slug: "reading-data",
    title: "都道府県データの読み方・分析",
    short: "平均・中央値・相関の読み方とランキングの落とし穴",
    lead: "都道府県のランキングは、そのまま信じると読み違えます。平均と中央値の使い分け、相関と因果の違い、人口・面積あたりへの直し方など、統計データを正しく比べるための考え方を、東西日本37指標の比較や総合スコア、クラスター分析の実例とともにまとめました。ランキングを読む前にどうぞ。",
    findings: [
      "東日本と西日本を37指標で比べると、差が大きいのは電気代・気温・医師数・塩分で、牛肉・豚肉の価格には差がありません。",
      "図書館数と大学数の相関係数は0.925ですが、人口を調整するとほぼゼロになります。",
      "都道府県は県境で分かれておらず、20指標の主成分分析では「本当の仲間」が見えてきます。",
      "総合力スコアの満点は群馬県のみで、5指標すべてで中央値を上回る県は群馬県だけです。",
    ],
    slugs: [
      "how-to-compare-prefecture-data",
      "what-i-learned-comparing-prefecture-data",
      "east-west-japan-37-indicators-comparison",
      "correlation-not-found-is-also-a-discovery",
      "spurious-correlation-library-university-population",
      "prefecture-livability-ranking-five-metrics",
      "prefecture-composite-score-explained",
      "prefecture-archetypes-pca-clustering-analysis",
      "prefecture-nearest-neighbor-statistical-twin",
      "lesson-to-my-past-self-just-ship-it"
    ]
  }
];

/** テーマに載せる記事（存在し、検索対象のもの）を、定義の順で返す */
export function getTopicArticles(topic: Topic): Article[] {
  return topic.slugs
    .map((s) => getArticle(s))
    .filter((a): a is Article => !!a && !a.noindex);
}

/** 記事が属する最初のテーマを返す */
export function findTopicForArticle(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slugs.includes(slug));
}

/** どのテーマにも属さない、検索対象の記事（サイトマップの「その他」用） */
export function getUncategorizedArticles(): Article[] {
  const used = new Set(TOPICS.flatMap((t) => t.slugs));
  return ARTICLE_LIST.filter((a) => !a.noindex && !used.has(a.slug));
}
