import { baseBenefit, baseSelfPay, coursesOfCategory, type Course } from "@/lib/data";
import { yen } from "@/lib/benefit";

/** カテゴリ内で実質自己負担額がいちばん小さい講座（同額なら定価が安い方） */
export function bestInCategory(category: string): Course | undefined {
  return [...coursesOfCategory(category)].sort((a, b) => baseSelfPay(a) - baseSelfPay(b) || a.priceYenTaxIncl - b.priceYenTaxIncl)[0];
}

export function highlightFor(c: Course) {
  return {
    label: "給付後の実質自己負担額（基本給付）",
    value: yen(baseSelfPay(c)),
    badge: "税込定価 " + yen(c.priceYenTaxIncl) + " − 給付見込 " + yen(baseBenefit(c)) + "（" + c.provider + " " + c.courseName + "）",
  };
}
