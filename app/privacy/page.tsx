import type { Metadata } from "next";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "プライバシーポリシー・免責事項・広告表記",
  description: "マナビワリのプライバシーポリシー、免責事項、広告（PR）表記、Amazonアソシエイト表記です。",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">プライバシーポリシー・免責事項・広告表記</h1>
      <div className="mt-4 space-y-5 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">広告（PR）表記について</h2>
          <p className="mt-1">{site.prBanner} 広告リンクを掲載する場合は、リンク付近またはページ内に「PR」と表示します。</p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900">Amazonアソシエイトについて</h2>
          <p className="mt-1">
            {site.affiliateEnabled
              ? site.amazonDisclosure
              : "当サイトは、Amazonアソシエイトのトラッキング設定が有効になった場合、Amazonのアソシエイトとして適格販売により収入を得ることがあります。現在、AmazonへのリンクにはトラッキングIDを付けていません。"}
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900">免責事項</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>掲載している受講料・給付区分は確認日時点の公式情報にもとづきます。料金改定や指定状況の変更により、実際と異なる場合があります。</li>
            <li>シミュレーターの結果は制度上の計算による目安です。給付の可否・金額はハローワークが決定します。</li>
            <li>当サイトの情報を利用したことにより生じた損害について、運営者は責任を負いかねます。</li>
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900">個人情報の取り扱い</h2>
          <p className="mt-1">当サイトは、お問い合わせをいただいた場合を除き、利用者の個人情報を取得しません。シミュレーターの入力内容はブラウザ内で計算され、サーバーには送信されません。</p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900">Cookie・アクセス解析</h2>
          <p className="mt-1">配信に用いるCloudflareが、セキュリティや配信のために必要なCookie等を使用する場合があります。外部リンク先での情報の取り扱いは、各サイトのプライバシーポリシーをご確認ください。</p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900">お問い合わせ</h2>
          <p className="mt-1">{site.operator.organization}　<a href={"mailto:" + site.operator.email} className="text-teal-800 underline">{site.operator.email}</a></p>
        </section>
      </div>
    </>
  );
}
