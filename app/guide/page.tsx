import type { Metadata } from "next";
import SystemTable from "@/components/SystemTable";
import DealHighlight from "@/components/DealHighlight";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "教育訓練給付金ガイド｜一般・特定一般・専門実践の違いと申請期限",
  description: "教育訓練給付金の3区分（一般・特定一般・専門実践）の給付率・上限・追加給付、雇用保険加入期間の要件、受講前の手続き、ハローワークへの申請期限を2026年12月時点の厚生労働省公式情報で整理します。",
  alternates: { canonical: "/guide/" },
};

export default function GuidePage() {
  const L = site.officialLinks;
  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">教育訓練給付金ガイド（2026年12月時点）</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        教育訓練給付金は、厚生労働大臣が指定する教育訓練を修了した場合に、教育訓練経費の一部が支給される雇用保険の制度です。対象講座は、レベルなどに応じて「専門実践教育訓練」「特定一般教育訓練」「一般教育訓練」の3種類があります。
      </p>

      <section className="mt-6">
        <h2 className="text-lg font-bold text-slate-900">3区分の比較</h2>
        <div className="mt-3"><SystemTable /></div>
      </section>

      <DealHighlight slot="guide" heading="受講したい講座が対象かは検索システムで確認" highlightLabel="厚生労働省公式" highlightValue="教育訓練給付金 検索システム" body="指定講座は検索システムで調べられます。受講開始日が指定期間内かどうかも、ハローワークとスクールに確認しましょう。" cta="検索システムで対象講座を探す" />

      <section className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <div>
          <h2 className="text-lg font-bold text-slate-900">一般教育訓練</h2>
          <p className="mt-1">雇用の安定・就職の促進に資する教育訓練が対象です。修了した場合、教育訓練経費の20%（上限10万円）が訓練修了後に支給されます。</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">特定一般教育訓練</h2>
          <p className="mt-1">速やかな再就職及び早期のキャリア形成に資する教育訓練が対象です。教育訓練経費の40%（上限20万円）が訓練修了後に支給されます。これに加え、資格取得等をし、かつ訓練修了後1年以内に雇用保険の被保険者として雇用された場合などは、50%（上限25万円）まで支給されます（令和6年10月以降に開講する講座の場合）。</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">専門実践教育訓練</h2>
          <p className="mt-1">中長期的キャリア形成に資する教育訓練が対象です。教育訓練経費の50%（年間上限40万円）が、訓練受講中6か月ごとに支給されます。資格取得等をし、かつ訓練修了後1年以内に雇用保険の被保険者として雇用された場合などは70%（年間上限56万円）、さらに訓練修了後の賃金が受講開始前と比べて5%以上上昇した場合は80%（年間上限64万円）まで支給されます（令和6年10月以降に開講する講座の場合）。給付は最大3年間で、その場合の上限は192万円です。</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">支給額の共通ルール</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>給付額が4,000円を超えない場合は支給されません。</li>
            <li>割引やポイント利用があった場合などは、実際に支払った額をもとに教育訓練経費が計算されます。</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">雇用保険の加入期間の要件</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>原則として、受講開始日に雇用保険の加入期間が3年以上あること。</li>
            <li>過去に教育訓練給付金を受けたことがない初めての受給では、一般・特定一般は1年以上、専門実践は2年以上あれば受給できます。</li>
            <li>離職者は、雇用保険の資格を喪失した日以降、受講開始日までが1年以内であることも必要です。</li>
            <li>受講開始日の前日から3年以内に教育訓練給付金の支給を受けたことがある場合は支給されません。</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">受講前の手続き</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>特定一般・専門実践：訓練前キャリアコンサルティングを受け、受講開始日の2週間前までにハローワークで受給資格確認を行います。</li>
            <li>一般：事前の受給資格確認は不要ですが、受講開始前にハローワークで支給要件照会ができます。</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">支給申請の期限</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>一般・特定一般：受講修了日の翌日から1か月以内。</li>
            <li>専門実践：受講開始日から6か月ごとの期間の末日の翌日から1か月以内、または修了日の翌日から1か月以内。</li>
            <li>特定一般・専門実践の追加給付には別途の申請期限があります。詳しくはハローワークへお問い合わせください。</li>
            <li>手続きはe-Govの電子申請も利用できます。</li>
          </ul>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
        <h2 className="text-lg font-bold text-slate-900">公式情報</h2>
        <ul className="mt-2 space-y-1">
          <li><a href={L.mhlw} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline">厚生労働省 教育訓練給付金</a></li>
          <li><a href={L.hellowork} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline">ハローワークインターネットサービス 教育訓練給付金</a></li>
          <li><a href={L.procedure} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline">厚生労働省 教育訓練給付金（手続の流れ）</a></li>
          <li><a href={L.search} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline">教育訓練給付金 検索システム</a></li>
        </ul>
        <p className="mt-2 text-xs text-slate-500">確認日：2026-12-23</p>
      </section>
    </>
  );
}
