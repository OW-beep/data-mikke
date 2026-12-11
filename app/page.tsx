import Link from "next/link";
import { DATASET_LIST } from "@/datasets";
import { ARTICLE_LIST } from "@/articles";
import { getCategoryColor, getCategoryEmoji } from "@/lib/categoryColors";
import { OperatorStrip } from "@/components/OperatorStrip";
import { TOPICS } from "@/lib/topics";
import { WORRIES } from "@/lib/worries";
import { UPDATES } from "@/lib/updates";

export default function HomePage() {
  const latestArticles = ARTICLE_LIST.filter((a) => !a.noindex).slice(0, 8);
  const featuredArticles = ARTICLE_LIST.filter((a) => a.featured && !a.noindex).slice(0, 4);

  const categories = Array.from(new Set(DATASET_LIST.map((d) => d.category))).map((category) => ({
    category,
    count: DATASET_LIST.filter((d) => d.category === category).length
  }));

  return (
    <div>
      <p className="dm-eyebrow">都道府県統計図鑑</p>
      <h1>
        知りたい数字を、
        <br />
        みっけ。
      </h1>
      <p className="dm-lede">
        e-Stat・総務省統計局・国土地理院などが公開するオープンデータを、都道府県ごとに見つけて、比べて、
        意味を読み解ける形に整えました。数字は標本のように、出典・年・単位をつけてお届けします。
      </p>

      <OperatorStrip />

      <h2 style={{ marginTop: 32 }}>新着記事</h2>
      <div className="dm-article-row-list">
        {latestArticles.map((a, i) => (
          <div key={a.slug} className="dm-article-row">
            {i === 0 && <span className="dm-article-row-badge dm-badge-new">NEW</span>}
            <Link href={`/articles/${a.slug}`}>{a.title}</Link>
          </div>
        ))}
      </div>
      <div className="dm-back-link">
        <Link href="/articles">解説記事をすべて見る →</Link>
      </div>

      <hr className="dm-divider" />

      <h2 style={{ marginTop: 32 }}>こんな悩み・疑問から探す</h2>
      <p className="dm-doc-updated" style={{ marginTop: 4 }}>
        数字そのものより「知りたいこと」から入りたい方へ。答えになる記事・ツールを案内します。
      </p>
      <div className="dm-usecase-grid" style={{ marginTop: 12 }}>
        {WORRIES.map((w) => (
          <Link key={w.href} href={w.href} className="dm-usecase-card">
            <p className="dm-usecase-title">{w.worry}</p>
            <p className="dm-usecase-desc">{w.answer}</p>
          </Link>
        ))}
      </div>

      <div className="dm-usecase-grid" style={{ marginTop: 24 }}>
        <Link href="/compare" className="dm-usecase-card">
          <p className="dm-usecase-title">引っ越し・移住先を比べる</p>
          <p className="dm-usecase-desc">気になる2つの都道府県を、家賃・治安・医療などまとめて比較</p>
        </Link>
        <Link href="/articles" className="dm-usecase-card">
          <p className="dm-usecase-title">自由研究・レポートの下調べ</p>
          <p className="dm-usecase-desc">出典付きのデータと解説記事を、そのまま資料に使える形で</p>
        </Link>
        <Link href="/prefecture/tokyo" className="dm-usecase-card">
          <p className="dm-usecase-title">地元・出身地を数字で知る</p>
          <p className="dm-usecase-desc">都道府県ごとのページで、全指標の順位を一気に確認</p>
        </Link>
        <Link href="/analysis" className="dm-usecase-card">
          <p className="dm-usecase-title">地域選定・企画の下調べ</p>
          <p className="dm-usecase-desc">相関・変動係数から、地域ごとの特徴や関連性を確認</p>
        </Link>
      </div>

      <div className="dm-usecase-grid" style={{ marginTop: 14 }}>
        <Link href="/feature/population" className="dm-usecase-card">
          <p className="dm-usecase-title">特集: 人口統計</p>
          <p className="dm-usecase-desc">人口・人口密度・高齢化率・出生率などをまとめて見る</p>
        </Link>
        <Link href="/feature/tourism-culture" className="dm-usecase-card">
          <p className="dm-usecase-title">特集: 観光・地域文化</p>
          <p className="dm-usecase-desc">文化財・伝統工芸・温泉地・喫茶店文化をまとめて見る</p>
        </Link>
      </div>

      <h2 style={{ marginTop: 32 }}>テーマから探す</h2>
      <div className="dm-usecase-grid" style={{ marginTop: 14 }}>
        {TOPICS.map((t) => (
          <Link key={t.slug} href={`/topics/${t.slug}`} className="dm-usecase-card">
            <p className="dm-usecase-title">{t.title}</p>
            <p className="dm-usecase-desc">{t.short}</p>
          </Link>
        ))}
      </div>

      <hr className="dm-divider" />

      <div>
        <h2>おすすめ記事</h2>
        <div className="dm-article-row-list">
          {featuredArticles.map((a) => (
            <div key={a.slug} className="dm-article-row">
              <span className="dm-article-row-badge dm-badge-hot">PICK</span>
              <Link href={`/articles/${a.slug}`}>{a.title}</Link>
            </div>
          ))}
        </div>
        <p className="dm-doc-updated" style={{ marginTop: 8 }}>
          ※ アクセス解析データではなく、当サイトが選んだおすすめ記事です。
        </p>
      </div>

      <hr className="dm-divider" />

      <h2 style={{ marginTop: 32 }}>自分で試せる分析ツール</h2>
      <p className="dm-doc-updated" style={{ marginTop: 4 }}>
        当サイトのデータを使って、その場で計算できる独自ツールです。出典・年つきの数字で、思い込みを確かめられます。
      </p>
      <div className="dm-usecase-grid" style={{ marginTop: 12 }}>
        <Link href="/tools/correlation" className="dm-usecase-card">
          <p className="dm-usecase-title">相関ツール</p>
          <p className="dm-usecase-desc">2つの指標を自由に選んで、47都道府県の散布図・相関係数・偏差値をその場で計算</p>
        </Link>
        <Link href="/compare" className="dm-usecase-card">
          <p className="dm-usecase-title">都道府県くらべ</p>
          <p className="dm-usecase-desc">気になる2つの都道府県を、全指標で横並びに比較</p>
        </Link>
        <Link href="/tools/kurashi" className="dm-usecase-card">
          <p className="dm-usecase-title">くらしツール</p>
          <p className="dm-usecase-desc">家賃・電気代などの生活費から、暮らしの数字を試算</p>
        </Link>
      </div>

      <h2 style={{ marginTop: 32 }}>最近の更新</h2>
      <div className="dm-article-list">
        {UPDATES.slice(0, 3).map((u, i) => (
          <div key={`${u.date}-${i}`} className="dm-article-item">
            <div className="dm-article-meta">{u.date}</div>
            <p className="dm-article-excerpt">
              {u.note.length > 140 ? `${u.note.slice(0, 140)}…` : u.note}
            </p>
          </div>
        ))}
      </div>
      <div className="dm-back-link">
        <Link href="/updates">更新履歴をすべて見る →</Link>
        {" ／ "}
        <Link href="/feed.xml">RSSで新着を受け取る →</Link>
      </div>

      <hr className="dm-divider" />

      <h2>データをカテゴリから探す</h2>
      <div className="dm-category-grid">
        {categories.map(({ category, count }) => {
          const color = getCategoryColor(category);
          return (
            <Link
              key={category}
              href={`/datasets#${encodeURIComponent(category)}`}
              className="dm-category-pill"
              style={{ borderColor: color }}
            >
              <span className="dm-category-pill-emoji">{getCategoryEmoji(category)}</span>
              <span className="dm-category-pill-name">{category}</span>
              <span className="dm-category-pill-count">{count}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
