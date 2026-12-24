import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseExplorer from "@/components/CourseExplorer";
import DealHighlight from "@/components/DealHighlight";
import AmazonBooks from "@/components/AmazonBooks";
import JsonLd from "@/components/JsonLd";
import { baseBenefit, baseSelfPay, categories, categoryOf, coursesOfCategory, resolveSlot, site, typeName } from "@/lib/data";
import { explorerItems } from "@/lib/explorer";
import { bestInCategory, highlightFor } from "@/lib/highlight";
import { yen } from "@/lib/benefit";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.filter((c) => coursesOfCategory(c.slug).length > 0).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryOf(slug);
  if (!c) return {};
  return {
    title: c.name + "の給付金対象講座｜実質負担で比較",
    description: c.description,
    alternates: { canonical: "/categories/" + c.slug + "/" },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryOf(slug);
  if (!cat) notFound();
  const list = [...coursesOfCategory(slug)].sort((a, b) => baseSelfPay(a) - baseSelfPay(b));
  if (list.length === 0) notFound();
  const best = bestInCategory(slug);
  const h = best ? highlightFor(best) : null;
  const impressionUrls = [
    ...new Set(
      [...(best && h ? [resolveSlot("category-" + slug)] : []), ...list.map((c) => resolveSlot("course-" + c.slug))]
        .filter((l) => l?.isAd && l.impressionUrl)
        .map((l) => l!.impressionUrl as string),
    ),
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.name, item: site.origin + "/" },
            { "@type": "ListItem", position: 2, name: cat.name, item: site.origin + "/categories/" + cat.slug + "/" },
          ],
        }}
      />
      <nav aria-label="パンくず" className="text-xs text-slate-500"><Link href="/" className="underline">{site.name}</Link> ＞ {cat.name}</nav>
      <h1 className="mt-2 text-2xl font-extrabold text-slate-900">{cat.icon} {cat.name}の給付金対象講座を実質負担で比較</h1>
      <p className="mt-2 text-sm text-slate-600">{cat.description}（{list.length}講座）</p>

      <section className="mt-5">
        <h2 className="text-lg font-bold text-slate-900">比較一覧（実質自己負担額が安い順）</h2>
        {/* スマホ：カード */}
        <ul className="mt-3 grid gap-3 sm:hidden">
          {list.map((c) => (
            <li key={c.slug} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500 break-anywhere">{c.provider}</p>
              <Link href={"/courses/" + c.slug + "/"} className="font-bold text-teal-800 underline break-anywhere">{c.courseName}</Link>
              <p className="mt-1 text-xs text-slate-600">{typeName(c.benefitType)}／{c.duration}</p>
              {courseAdLink(c.slug, "mobile")}
              <dl className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-lg bg-slate-50 p-2"><dt className="text-slate-500">税込定価</dt><dd className="font-bold">{yen(c.priceYenTaxIncl)}</dd></div>
                <div className="rounded-lg bg-amber-50 p-2"><dt className="text-amber-800">給付見込</dt><dd className="font-bold text-amber-700">{yen(baseBenefit(c))}</dd></div>
                <div className="rounded-lg bg-teal-50 p-2"><dt className="text-teal-800">実質負担</dt><dd className="font-extrabold text-teal-700">{yen(baseSelfPay(c))}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        {/* sm以上：表 */}
        <div className="mt-3 hidden overflow-x-auto sm:block">
          <table className="w-full border-collapse bg-white text-sm">
            <thead>
              <tr className="bg-teal-700 text-left text-white">
                <th className="p-2">スクール</th><th className="p-2">講座</th><th className="p-2">給付区分</th><th className="p-2 text-right">税込定価</th><th className="p-2 text-right">給付見込</th><th className="p-2 text-right">実質負担</th>
              </tr>
            </thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.slug} className="border-b border-slate-200">
                  <td className="p-2">{c.provider}</td>
                  <td className="p-2">
                    <Link href={"/courses/" + c.slug + "/"} className="text-teal-800 underline">{c.courseName}</Link>
                    {courseAdLink(c.slug, "desktop", false)}
                  </td>
                  <td className="p-2">{typeName(c.benefitType)}</td>
                  <td className="p-2 text-right">{yen(c.priceYenTaxIncl)}</td>
                  <td className="p-2 text-right">{yen(baseBenefit(c))}</td>
                  <td className="p-2 text-right font-bold text-teal-700">{yen(baseSelfPay(c))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">給付見込・実質負担は基本給付（追加給付を含まない）で、税込定価から計算した目安です。</p>
      </section>

      {best && h && (
        <DealHighlight slot={"category-" + slug} heading={cat.name + "で実質負担がいちばん小さい講座"} highlightLabel={h.label} highlightValue={h.value} badge={h.badge} body="給付の対象になるか、受講開始日が指定期間内かは、申込前に公式情報とハローワークで確認してください。" cta={best.provider + "の公式情報を見る"} renderImpression={false} />
      )}

      {list.length > 1 && (
        <section className="mt-6">
          <h2 className="text-lg font-bold text-slate-900">{cat.name}の講座を絞り込む</h2>
          <div className="mt-3"><CourseExplorer items={explorerItems(coursesOfCategory(slug))} categories={[]} fixedCategory={slug} /></div>
        </section>
      )}

      {list.length <= 1 && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">{cat.name}の講座を比べるときのポイント</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>実質自己負担額は、税込定価から基本給付を差し引いた目安です。割引やポイント利用があると、給付の計算対象になる額が変わります。</li>
            <li>受講開始日が講座の指定期間内かどうか、自分が受給要件を満たすかを、申込前にハローワークで確認してください。</li>
            <li>講座ごとの計算根拠・受給条件・手続きスケジュール・出典は、各講座ページで確認できます。</li>
          </ul>
        </section>
      )}

      {/* ASP計測画像は、お得ハイライト枠・スマホ用カード・PC用表で同じ素材が複数回出ても、ページ末尾で素材ごとに1回だけ出す */}
      {impressionUrls.map((u) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={u} src={u} width={1} height={1} alt="" aria-hidden="true" className="h-px w-px border-0" />
      ))}

      <AmazonBooks category={slug} categoryName={cat.name} />
    </>
  );
}

/**
 * カテゴリ一覧の講座別ASPリンク。その講座の course スロットに ASP リンクがあるときだけ、PR表記付きで出す。
 * スマホ用カードとPC用表の両方に出るため、表示側（viewport）ごとに出し分ける。
 */
function courseAdLink(slug: string, viewport: "mobile" | "desktop", block = true) {
  const l = resolveSlot("course-" + slug);
  if (!l?.isAd) return null;
  return (
    <a
      href={l.href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      data-affiliate-viewport={viewport}
      className={(block ? "mt-3 flex w-full" : "mt-1 inline-flex") + " min-h-11 items-center justify-center gap-1.5 rounded-xl border-2 border-teal-700 bg-white px-3 py-2 text-sm font-bold text-teal-800"}
    >
      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-white">PR</span>
      公式ページを見る（PR）
    </a>
  );
}
