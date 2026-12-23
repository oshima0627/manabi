import Link from "next/link";
import Simulator from "@/components/Simulator";
import CourseExplorer from "@/components/CourseExplorer";
import DealHighlight from "@/components/DealHighlight";
import SystemTable from "@/components/SystemTable";
import JsonLd from "@/components/JsonLd";
import { categories, courses, site } from "@/lib/data";
import { explorerCategories, explorerItems } from "@/lib/explorer";
import { bestInCategory, highlightFor } from "@/lib/highlight";

export default function Home() {
  const presets = courses.map((c) => ({ slug: c.slug, label: c.provider + "｜" + c.courseName, price: c.priceYenTaxIncl, type: c.benefitType }));
  const live = categories.filter((c) => courses.some((x) => x.category === c.slug));
  const prog = bestInCategory("programming-ai");
  const takken = bestInCategory("takken");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.origin + "/", description: site.description }} />
      <section className="rounded-3xl bg-gradient-to-br from-teal-700 to-teal-900 p-5 text-white sm:p-8">
        <p className="text-sm font-bold text-teal-100">{site.tagline}</p>
        <h1 className="mt-1 text-2xl font-extrabold leading-snug sm:text-4xl">給付金を差し引いた「実質いくら」で、資格・スクールを比べる。</h1>
        <p className="mt-3 text-sm leading-relaxed text-teal-50 sm:text-base">
          教育訓練給付金（一般・特定一般・専門実践）の対象講座を、各社公式の税込定価と厚生労働省の制度をもとに比較します。掲載は公式情報で確認できた{courses.length}講座です。
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#simulator" className="inline-flex min-h-12 items-center rounded-xl bg-amber-400 px-4 font-bold text-amber-950">実質負担を計算する</a>
          <a href="#search" className="inline-flex min-h-12 items-center rounded-xl bg-white/15 px-4 font-bold text-white ring-1 ring-white/40">講座を探す</a>
        </div>
      </section>

      <section id="simulator" className="mt-8 scroll-mt-4">
        <h2 className="text-xl font-extrabold text-slate-900">実質自己負担額シミュレーター</h2>
        <p className="mt-1 text-sm text-slate-600">講座を選ぶか受講料を入力すると、給付見込額・実質自己負担額・受給要件の目安・手続きスケジュールがすぐに出ます。</p>
        <div className="mt-3">
          <Simulator presets={presets} />
        </div>
        <p className="mt-2 text-right text-sm"><Link href="/simulator/" className="text-teal-700 underline">シミュレーター専用ページを開く</Link></p>
      </section>

      {prog && (
        <DealHighlight slot="category-programming-ai" heading="プログラミング・AIは専門実践で給付率が大きい" {...highlightFor(prog)} highlightLabel={highlightFor(prog).label} highlightValue={highlightFor(prog).value} body="専門実践教育訓練は基本50%、条件を満たせば最大80%が給付されます。対象講座の公式情報を確認しましょう。" cta="プログラミング・AI講座の公式情報を見る" />
      )}

      <section className="mt-8">
        <h2 className="text-xl font-extrabold text-slate-900">カテゴリから探す</h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {live.map((c) => {
            const n = courses.filter((x) => x.category === c.slug).length;
            return (
              <li key={c.slug}>
                <Link href={"/categories/" + c.slug + "/"} className="flex h-full min-h-20 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm hover:border-teal-400">
                  <span className="text-2xl" aria-hidden>{c.icon}</span>
                  <span className="mt-1 text-sm font-bold text-slate-800">{c.name}</span>
                  <span className="text-xs text-slate-500">{n}講座</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="search" className="mt-8 scroll-mt-4">
        <h2 className="text-xl font-extrabold text-slate-900">講座を検索・絞り込み</h2>
        <p className="mt-1 text-sm text-slate-600">給付見込・実質負担は基本給付（追加給付を含まない）で計算しています。</p>
        <div className="mt-3">
          <CourseExplorer items={explorerItems()} categories={explorerCategories()} />
        </div>
      </section>

      {takken && (
        <DealHighlight slot="category-takken" heading="宅建は一般教育訓練で受講料の20%が戻る" {...highlightFor(takken)} highlightLabel={highlightFor(takken).label} highlightValue={highlightFor(takken).value} body="一般教育訓練は修了後に受講料の20%（上限10万円）が支給されます。講座ごとの実質負担を比べてみましょう。" cta="宅建講座の給付制度ページを見る" />
      )}

      <section className="mt-8">
        <h2 className="text-xl font-extrabold text-slate-900">教育訓練給付金の制度クイック比較</h2>
        <p className="mt-1 text-sm text-slate-600">2026年12月時点の厚生労働省・ハローワーク公式情報にもとづきます。</p>
        <div className="mt-3"><SystemTable /></div>
        <p className="mt-2 text-right text-sm"><Link href="/guide/" className="text-teal-700 underline">給付金ガイドを読む</Link></p>
      </section>
    </>
  );
}
