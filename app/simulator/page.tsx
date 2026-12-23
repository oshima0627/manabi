import type { Metadata } from "next";
import Simulator from "@/components/Simulator";
import DealHighlight from "@/components/DealHighlight";
import { courses } from "@/lib/data";

export const metadata: Metadata = {
  title: "実質自己負担額シミュレーター",
  description: "税込受講料と給付区分（一般・特定一般・専門実践）、雇用保険の加入期間から、教育訓練給付金の給付見込額と実質自己負担額、受給要件の目安、手続きスケジュールを計算します。",
  alternates: { canonical: "/simulator/" },
};

export default function SimulatorPage() {
  const presets = courses.map((c) => ({ slug: c.slug, label: c.provider + "｜" + c.courseName, price: c.priceYenTaxIncl, type: c.benefitType }));
  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">実質自己負担額シミュレーター</h1>
      <p className="mt-2 text-sm text-slate-600">講座プリセットを選ぶか、任意の税込受講料を入力してください。給付区分・雇用保険加入期間・受給回数を切り替えると結果が更新されます。</p>
      <div className="mt-4"><Simulator presets={presets} /></div>
      <DealHighlight slot="simulator" heading="対象講座かどうかは厚労省の検索システムで確認" highlightLabel="確認できること" highlightValue="指定講座・指定期間" body="給付の対象になるのは、受講開始日が指定期間内の厚生労働大臣指定講座です。受講前に検索システムとハローワークで確認しましょう。" cta="教育訓練給付金 検索システムを開く" />
    </>
  );
}
