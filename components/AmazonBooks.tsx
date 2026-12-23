import { amazonBookQuery, amazonBookUrl, site } from "@/lib/data";

/** 関連資格テキストの Amazon 検索枠。affiliateEnabled=false のあいだはタグなし検索URL。 */
export default function AmazonBooks({ category, categoryName }: { category: string; categoryName: string }) {
  const href = amazonBookUrl(category);
  return (
    <aside className="my-6 rounded-2xl border border-slate-200 bg-white p-4" aria-label="関連資格テキスト">
      <h2 className="text-base font-bold text-slate-900">{categoryName}の関連テキスト・参考書を探す</h2>
      <p className="mt-1 text-sm text-slate-600">講座の教材とは別に独学用の書籍を探す場合の、Amazonでの書籍検索（検索語：{amazonBookQuery(category)}）です。</p>
      <a
        href={href}
        target="_blank"
        rel={site.affiliateEnabled ? "nofollow sponsored noopener noreferrer" : "noopener noreferrer"}
        className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-amazon px-4 py-3 text-base font-bold text-slate-900 shadow"
      >
        Amazonで{categoryName}の本を探す
      </a>
      {site.affiliateEnabled && <p className="mt-2 text-xs text-slate-500">{site.amazonDisclosure}</p>}
    </aside>
  );
}
