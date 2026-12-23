import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DealHighlight from "@/components/DealHighlight";
import AmazonBooks from "@/components/AmazonBooks";
import JsonLd from "@/components/JsonLd";
import { baseBenefit, baseSelfPay, categoryOf, courseBySlug, courses, maxBenefit, site, typeName } from "@/lib/data";
import { BENEFIT_TYPES, calcBenefit, scheduleFor, yen } from "@/lib/benefit";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = courseBySlug(slug);
  if (!c) return {};
  return {
    title: c.provider + " " + c.courseName + "の給付金と実質負担",
    description: c.provider + "「" + c.courseName + "」は" + typeName(c.benefitType) + "の対象講座。税込定価" + yen(c.priceYenTaxIncl) + "、基本給付後の実質自己負担額は" + yen(baseSelfPay(c)) + "（目安）。",
    alternates: { canonical: "/courses/" + c.slug + "/" },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = courseBySlug(slug);
  if (!c) notFound();
  const cat = categoryOf(c.category);
  const info = BENEFIT_TYPES[c.benefitType];
  const base = calcBenefit(c.priceYenTaxIncl, c.benefitType, 0, 1);
  const stages = info.stages.map((s) => ({ s, r: calcBenefit(c.priceYenTaxIncl, c.benefitType, s.stage, 1) }));
  const related = courses.filter((x) => x.category === c.category && x.slug !== c.slug);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.name, item: site.origin + "/" },
            { "@type": "ListItem", position: 2, name: cat?.name ?? "", item: site.origin + "/categories/" + c.category + "/" },
            { "@type": "ListItem", position: 3, name: c.courseName, item: site.origin + "/courses/" + c.slug + "/" },
          ],
        }}
      />
      <nav aria-label="パンくず" className="text-xs text-slate-500 break-anywhere">
        <Link href="/" className="underline">{site.name}</Link> ＞ <Link href={"/categories/" + c.category + "/"} className="underline">{cat?.name}</Link> ＞ {c.courseName}
      </nav>
      <p className="mt-2 text-sm text-slate-500 break-anywhere">{c.provider}</p>
      <h1 className="text-2xl font-extrabold text-slate-900 break-anywhere">{c.courseName}</h1>
      <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{cat?.name}</span>
        <span className="rounded-full bg-teal-100 px-2 py-0.5 font-bold text-teal-800">{typeName(c.benefitType)}</span>
      </div>

      <section className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">税込定価</p><p className="mt-1 text-xl font-extrabold">{yen(c.priceYenTaxIncl)}</p></div>
        <div className="rounded-2xl bg-amber-50 p-4 shadow-sm"><p className="text-xs text-amber-800">給付見込額（基本）</p><p className="mt-1 text-xl font-extrabold text-amber-700">{yen(baseBenefit(c))}</p></div>
        <div className="rounded-2xl bg-teal-700 p-4 text-white shadow-sm"><p className="text-xs">実質自己負担額（基本給付後）</p><p className="mt-1 text-2xl font-extrabold">{yen(baseSelfPay(c))}</p></div>
      </section>
      {info.stages.length > 1 && (
        <p className="mt-2 text-sm text-slate-700">条件を満たした場合の最大給付は {yen(maxBenefit(c))}、その場合の実質負担は {yen(c.priceYenTaxIncl - maxBenefit(c))} です。</p>
      )}

      <DealHighlight slot={"course-" + c.slug} heading="この講座の給付後の実質負担" highlightLabel="実質自己負担額（基本給付後）" highlightValue={yen(baseSelfPay(c))} badge={"税込定価 " + yen(c.priceYenTaxIncl) + " − 給付見込 " + yen(baseBenefit(c))} body="受講料・給付区分・キャンペーンは変わることがあります。申込前に公式ページで最新の内容を確認してください。" cta={c.provider + "の公式ページを見る"} />

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold text-slate-900">計算根拠</h2>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {stages.map(({ s, r }) => (
            <li key={s.stage}>
              {s.label}：{yen(c.priceYenTaxIncl)} × {Math.round(s.rate * 100)}% ＝ {yen(r.raw)}
              {r.capped ? "（上限 " + yen(r.cap) + " を適用）" : ""} → 給付 {yen(r.benefit)}、実質負担 {yen(r.selfPay)}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">円未満切り捨ての目安です。実際の給付は、割引・ポイント利用などを差し引いた教育訓練経費をもとに計算されます。{c.benefitType === "senmon" ? "専門実践の上限は1年あたりの年間上限で計算しています。" : ""}</p>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold text-slate-900">講座情報</h2>
        <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
          <div><dt className="font-bold text-slate-700">給付区分</dt><dd>{typeName(c.benefitType)}</dd></div>
          <div><dt className="font-bold text-slate-700">学習期間</dt><dd>{c.duration}</dd></div>
          <div><dt className="font-bold text-slate-700">特徴</dt><dd className="break-anywhere">{c.features}</dd></div>
          <div><dt className="font-bold text-slate-700">価格の確認内容</dt><dd className="break-anywhere">{c.priceSource}</dd></div>
          {c.designationNo && <div><dt className="font-bold text-slate-700">厚生労働大臣指定講座番号</dt><dd className="break-anywhere">{c.designationNo}</dd></div>}
          {c.note && <div className="sm:col-span-2"><dt className="font-bold text-slate-700">注意</dt><dd className="break-anywhere">{c.note}</dd></div>}
        </dl>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold text-slate-900">受給条件（{info.name}）</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>雇用保険の加入期間：初めて受給する場合は{info.firstTimeMinYears}年以上、2回目以降は{info.repeatMinYears}年以上（前回受給から3年以上経過していること）。</li>
          <li>離職者は、離職後1年以内に受講を開始していること。</li>
          <li>厚生労働大臣の指定を受けた講座を、指定期間内に受講開始し、修了すること。</li>
          {info.requiresCareerConsulting && <li>受講前に訓練前キャリアコンサルティングを受け、開始2週間前までに受給資格確認を行うこと。</li>}
        </ul>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold text-slate-900">手続きスケジュール</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700">
          {scheduleFor(c.benefitType).map((s) => <li key={s}>{s}</li>)}
        </ol>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold text-slate-900">出典・確認日</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li><a href={c.officialUrl} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline break-anywhere">公式講座ページ：{c.officialUrl}</a></li>
          {c.benefitInfoUrl && <li><a href={c.benefitInfoUrl} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline break-anywhere">公式の給付金対象講座ページ：{c.benefitInfoUrl}</a></li>}
          <li><a href={site.officialLinks.hellowork} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline">ハローワークインターネットサービス 教育訓練給付金</a></li>
        </ul>
        <p className="mt-2 text-xs text-slate-500">確認日：{c.checkedAt}</p>
      </section>

      <AmazonBooks category={c.category} categoryName={cat?.name ?? ""} />

      {related.length > 0 && (
        <section className="mt-6">
          <h2 className="text-lg font-bold text-slate-900">同じカテゴリの講座</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={"/courses/" + r.slug + "/"} className="block rounded-xl border border-slate-200 bg-white p-3 hover:border-teal-400">
                  <span className="block text-xs text-slate-500">{r.provider}</span>
                  <span className="block font-bold text-slate-900 break-anywhere">{r.courseName}</span>
                  <span className="block text-sm text-teal-700">実質負担 {yen(baseSelfPay(r))}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
