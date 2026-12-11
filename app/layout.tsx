import Link from "next/link";
import Script from "next/script";
import { Shippori_Mincho_B1, Zen_Kaku_Gothic_New, JetBrains_Mono } from "next/font/google";
import { LogoMark } from "@/components/LogoMark";
import { SITE } from "@/lib/site";
import "./globals.css";
import "./eeat.css";

const display = Shippori_Mincho_B1({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display"
});

const body = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono"
});

export const metadata = {
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | 都道府県統計図鑑`,
    template: `%s | ${SITE.name}`
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: SITE.name,
    title: `${SITE.name} | 都道府県統計図鑑`,
    description: SITE.description
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} | 都道府県統計図鑑`,
    description: SITE.description
  },
  verification: {
    google: "KYZp6leIoJkmXQipodIUtUhXTopgEfgqFiQ7eJZuRZA"
  },
  // AdSenseのサイト確認用メタタグ（スクリプトと併用）
  other: SITE.adsenseClientId ? { "google-adsense-account": SITE.adsenseClientId } : undefined
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: ["データみっけ", "datamikke", "data-mikke"],
    url: SITE.url,
    description: SITE.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="ja" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {SITE.adsenseClientId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClientId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <header className="dm-header">
          <div className="dm-header-inner">
            <Link href="/" className="dm-brand">
              <LogoMark size={30} />
              データみっけ
            </Link>
            <nav className="dm-nav">
              <Link href="/articles">解説記事</Link>
              <Link href="/topics">テーマ別</Link>
              <Link href="/glossary">用語集</Link>
              <Link href="/guide">使い方</Link>
              <Link href="/compare">比較</Link>
              <Link href="/map">地図</Link>
              <Link href="/tools/kurashi">くらしツール</Link>
              <Link href="/analysis">分析</Link>
              <Link href="/tools/correlation">相関ツール</Link>
              <Link href="/datasets">データ一覧</Link>
              <Link href="/search" aria-label="サイト内検索">
                検索
              </Link>
            </nav>
          </div>
        </header>
        <main className="dm-main">{children}</main>
        <footer className="dm-footer">
          <div className="dm-footer-inner">
            <nav className="dm-footer-nav">
              <Link href="/tools/correlation">相関ツール</Link>
              <Link href="/topics">テーマ別ガイド</Link>
              <Link href="/glossary">統計用語集</Link>
              <Link href="/sitemap">サイトマップ</Link>
              <Link href="/resources">無料資料</Link>
              <Link href="/consulting">ご相談</Link>
              <Link href="/about">運営者情報</Link>
              <Link href="/editorial-policy">編集方針</Link>
              <Link href="/methodology">データの扱い方</Link>
              <Link href="/terms">利用規約</Link>
              <Link href="/updates">更新履歴</Link>
              <Link href="/feed.xml">RSS</Link>
              <Link href="/privacy">プライバシーポリシー</Link>
              <Link href="/contact">お問い合わせ</Link>
            </nav>
            <p className="dm-footer-copy">
              &copy; {new Date().getFullYear()} {SITE.name}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
