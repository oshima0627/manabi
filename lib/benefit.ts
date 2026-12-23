/**
 * 教育訓練給付金の計算。
 * 出典: 厚生労働省「教育訓練給付金」 https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/kyouiku.html
 *       ハローワークインターネットサービス「教育訓練給付金」 https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html
 * 確認日: 2026-12-23
 *
 * - 一般: 20%（上限10万円）
 * - 特定一般: 40%（上限20万円）。資格取得等＋修了後1年以内の就職等で50%（上限25万円）
 * - 専門実践: 50%（年間上限40万円）。同条件で70%（年間上限56万円）。さらに賃金5%以上上昇で80%（年間上限64万円）
 *   専門実践は最大3年間。
 * - 給付額が4,000円を超えない場合は支給されない。
 * 端数処理は公式に明記を確認できていないため、円未満切り捨てで計算し「目安」として表示する。
 */

export type BenefitType = "ippan" | "tokutei" | "senmon";
/** 0 = 基本給付のみ, 1 = 資格取得等＋就職等による追加, 2 = 専門実践の賃金上昇による追加 */
export type Stage = 0 | 1 | 2;

export interface BenefitTypeInfo {
  key: BenefitType;
  name: string;
  short: string;
  stages: { stage: Stage; label: string; rate: number; cap: number; capUnit: "total" | "year" }[];
  firstTimeMinYears: number;
  repeatMinYears: number;
  requiresCareerConsulting: boolean;
}

export const BENEFIT_TYPES: Record<BenefitType, BenefitTypeInfo> = {
  ippan: {
    key: "ippan",
    name: "一般教育訓練",
    short: "一般",
    stages: [{ stage: 0, label: "基本（20%）", rate: 0.2, cap: 100000, capUnit: "total" }],
    firstTimeMinYears: 1,
    repeatMinYears: 3,
    requiresCareerConsulting: false,
  },
  tokutei: {
    key: "tokutei",
    name: "特定一般教育訓練",
    short: "特定一般",
    stages: [
      { stage: 0, label: "基本（40%）", rate: 0.4, cap: 200000, capUnit: "total" },
      { stage: 1, label: "資格取得等＋就職等で追加（50%）", rate: 0.5, cap: 250000, capUnit: "total" },
    ],
    firstTimeMinYears: 1,
    repeatMinYears: 3,
    requiresCareerConsulting: true,
  },
  senmon: {
    key: "senmon",
    name: "専門実践教育訓練",
    short: "専門実践",
    stages: [
      { stage: 0, label: "基本（50%）", rate: 0.5, cap: 400000, capUnit: "year" },
      { stage: 1, label: "資格取得等＋就職等で追加（70%）", rate: 0.7, cap: 560000, capUnit: "year" },
      { stage: 2, label: "さらに賃金5%以上上昇で追加（80%）", rate: 0.8, cap: 640000, capUnit: "year" },
    ],
    firstTimeMinYears: 2,
    repeatMinYears: 3,
    requiresCareerConsulting: true,
  },
};

export const MIN_BENEFIT_YEN = 4000;

export interface BenefitResult {
  rate: number;
  raw: number;
  cap: number;
  benefit: number;
  selfPay: number;
  belowMinimum: boolean;
  capped: boolean;
}

export function calcBenefit(priceYen: number, type: BenefitType, stage: Stage = 0, years = 1): BenefitResult {
  const info = BENEFIT_TYPES[type];
  const st = info.stages.find((s) => s.stage === stage) ?? info.stages[0];
  const price = Math.max(0, Math.floor(priceYen || 0));
  const y = st.capUnit === "year" ? Math.min(3, Math.max(1, Math.floor(years || 1))) : 1;
  const cap = st.cap * y;
  const raw = Math.floor(Math.round(price * st.rate * 1000) / 1000);
  const belowMinimum = raw <= MIN_BENEFIT_YEN;
  const benefit = belowMinimum ? 0 : Math.min(raw, cap);
  return { rate: st.rate, raw, cap, benefit, selfPay: price - benefit, belowMinimum, capped: !belowMinimum && raw > cap };
}

export interface EligibilityResult {
  requiredYears: number;
  meetsYears: boolean;
  message: string;
}

export function checkEligibility(type: BenefitType, insuredYears: number, firstTime: boolean): EligibilityResult {
  const info = BENEFIT_TYPES[type];
  const requiredYears = firstTime ? info.firstTimeMinYears : info.repeatMinYears;
  const meetsYears = insuredYears >= requiredYears;
  const base = (firstTime ? "初めて受給する場合" : "2回目以降の受給の場合") + "、" + info.name + "は雇用保険の加入期間が" + requiredYears + "年以上必要です。";
  const extra = firstTime ? "" : " 前回の受給から3年以上経過していることも必要です。";
  return {
    requiredYears,
    meetsYears,
    message: base + (meetsYears ? " 入力された加入期間はこの目安を満たしています。" : " 入力された加入期間では目安を満たしません。") + extra,
  };
}

export function scheduleFor(type: BenefitType): string[] {
  const info = BENEFIT_TYPES[type];
  const steps: string[] = [];
  if (info.requiresCareerConsulting) {
    steps.push("受講開始前：ジョブ・カードを作成し、訓練前キャリアコンサルティングを受ける");
    steps.push("受講開始日の2週間前まで：ハローワークで受給資格確認（e-Govの電子申請も可）");
  } else {
    steps.push("受講開始前：必要に応じてハローワークで支給要件照会を行い、受給資格と講座の指定を確認する");
  }
  steps.push("受講開始：受講開始日が講座の指定期間内であることを確認する");
  if (type === "senmon") {
    steps.push("受講中：受講開始日から6か月ごとの期間の末日の翌日から1か月以内に、ハローワークへ支給申請（6か月ごと）");
    steps.push("修了時：修了日の翌日から1か月以内に支給申請");
    steps.push("追加給付（70%）：資格取得または就職した日のいずれか遅い日から1か月以内に申請");
    steps.push("追加給付（80%）：70%までの手続きを経たうえで、資格取得または就職した日のいずれか遅い日から1年以内に申請");
  } else {
    steps.push("修了後：受講修了日の翌日から1か月以内に、ハローワークへ支給申請");
    if (type === "tokutei") steps.push("追加給付（50%）：資格取得または就職した日のいずれか遅い日から1か月以内に申請");
  }
  return steps;
}

export function yen(n: number): string {
  return Math.round(n).toLocaleString("ja-JP") + "円";
}
