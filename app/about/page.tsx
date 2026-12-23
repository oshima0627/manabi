import type { Metadata } from "next";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "運営者情報",
  description: "マナビワリの運営者情報と編集方針です。",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const o = site.operator;
  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">運営者情報</h1>
      <dl className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
        <div><dt className="font-bold text-slate-700">サイト名</dt><dd>{site.name}（{site.tagline}）</dd></div>
        <div><dt className="font-bold text-slate-700">運営</dt><dd>{o.organization}（{o.name}）</dd></div>
        <div><dt className="font-bold text-slate-700">運営者サイト</dt><dd><a href={o.website} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline break-anywhere">{o.website}</a></dd></div>
        <div><dt className="font-bold text-slate-700">お問い合わせ</dt><dd><a href={"mailto:" + o.email} className="text-teal-800 underline">{o.email}</a></dd></div>
      </dl>
      <section className="mt-6 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">編集方針</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>受講料・給付区分は、各スクールの公式サイトまたは公式の教育訓練明示書で確認できたものだけを掲載し、出典URLと確認日を添えます。</li>
          <li>制度の内容は、厚生労働省・ハローワークの公式情報をもとに記載します。</li>
          <li>確認できない価格・講座・指定状況は掲載しません。</li>
        </ul>
      </section>
    </>
  );
}
