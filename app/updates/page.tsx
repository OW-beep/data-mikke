import { UPDATES } from "@/lib/updates";

export const metadata = {
  title: "データ更新履歴",
  description: "データみっけに掲載しているデータセット・記事の更新履歴。記事の追加・統合・加筆や、サイトの改善内容を日付順に記録しています。"
};

export default function UpdatesPage() {
  return (
    <div>
      <p className="dm-eyebrow">Updates</p>
      <h1>データ更新履歴</h1>
      <p className="dm-lede">データセット・記事の主な追加・更新履歴です。</p>

      <div className="dm-article-list">
        {UPDATES.map((u, i) => (
          <div key={`${u.date}-${i}`} className="dm-article-item">
            <div className="dm-article-meta">{u.date}</div>
            <p className="dm-article-excerpt">{u.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
