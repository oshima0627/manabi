import { baseBenefit, baseSelfPay, categories, categoryOf, courses, typeName, type Course } from "@/lib/data";
import type { ExplorerItem } from "@/components/CourseExplorer";

export function explorerItems(list: Course[] = courses): ExplorerItem[] {
  return list.map((c) => {
    const categoryName = categoryOf(c.category)?.name ?? c.category;
    return {
      slug: c.slug,
      category: c.category,
      categoryName,
      provider: c.provider,
      courseName: c.courseName,
      benefitType: c.benefitType,
      typeName: typeName(c.benefitType),
      price: c.priceYenTaxIncl,
      benefit: baseBenefit(c),
      selfPay: baseSelfPay(c),
      search: [c.provider, c.courseName, categoryName, typeName(c.benefitType), c.features].join(" ").toLowerCase(),
    };
  });
}

export function explorerCategories() {
  return categories.filter((c) => courses.some((x) => x.category === c.slug)).map((c) => ({ slug: c.slug, name: c.name }));
}
