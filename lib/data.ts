import site from "@/content/site.json";
import coursesJson from "@/data/courses.json";
import books from "@/content/amazon-books.json";
import links from "@/content/affiliate-links.json";
import { BENEFIT_TYPES, calcBenefit, type BenefitType } from "@/lib/benefit";

export interface Course {
  slug: string;
  category: string;
  provider: string;
  courseName: string;
  benefitType: BenefitType;
  priceYenTaxIncl: number;
  priceSource: string;
  duration: string;
  features: string;
  officialUrl: string;
  checkedAt: string;
  designationNo?: string;
  benefitInfoUrl?: string;
  note?: string;
}

export interface Category {
  slug: string;
  name: string;
  icon: string;
  description: string;
}

export const courses: Course[] = coursesJson.courses as Course[];
export const categories: Category[] = site.categories as Category[];
export { site };

export function categoryOf(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function coursesOfCategory(slug: string): Course[] {
  return courses.filter((c) => c.category === slug);
}

export function courseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

/** 基本給付のみを差し引いた実質自己負担額（追加給付は含めない） */
export function baseSelfPay(c: Course): number {
  return calcBenefit(c.priceYenTaxIncl, c.benefitType, 0, 1).benefit >= 0
    ? c.priceYenTaxIncl - calcBenefit(c.priceYenTaxIncl, c.benefitType, 0, 1).benefit
    : c.priceYenTaxIncl;
}

export function baseBenefit(c: Course): number {
  return calcBenefit(c.priceYenTaxIncl, c.benefitType, 0, 1).benefit;
}

/** 条件を満たした場合の最大給付（専門実践は80%、特定一般は50%、一般は20%） */
export function maxBenefit(c: Course): number {
  const stages = BENEFIT_TYPES[c.benefitType].stages;
  return calcBenefit(c.priceYenTaxIncl, c.benefitType, stages[stages.length - 1].stage, 1).benefit;
}

export function typeName(t: BenefitType): string {
  return BENEFIT_TYPES[t].name;
}

export function amazonBookUrl(category: string): string {
  const q = (books.queries as Record<string, string>)[category] ?? "資格 テキスト";
  const base = "https://www.amazon.co.jp/s?k=" + encodeURIComponent(q) + "&i=stripbooks";
  if (site.affiliateEnabled && site.associateTag) return base + "&tag=" + encodeURIComponent(site.associateTag);
  return base;
}

export function amazonBookQuery(category: string): string {
  return (books.queries as Record<string, string>)[category] ?? "資格 テキスト";
}

export interface ResolvedLink {
  href: string;
  isAd: boolean;
}

export function resolveSlot(slot: string): ResolvedLink | null {
  const s = (links.slots as Record<string, { official: string | null; asp: null | string | { url: string } }>)[slot];
  if (!s) return null;
  if (s.asp) return { href: typeof s.asp === "string" ? s.asp : s.asp.url, isAd: true };
  if (s.official) return { href: s.official, isAd: false };
  return null;
}
