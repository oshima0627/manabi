"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export interface ExplorerItem {
  slug: string;
  category: string;
  categoryName: string;
  provider: string;
  courseName: string;
  benefitType: "ippan" | "tokutei" | "senmon";
  typeName: string;
  price: number;
  benefit: number;
  selfPay: number;
  search: string;
}

type Sort = "selfpay-asc" | "price-asc" | "price-desc" | "benefit-desc";

const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

export default function CourseExplorer({
  items,
  categories,
  fixedCategory,
}: {
  items: ExplorerItem[];
  categories: { slug: string; name: string }[];
  fixedCategory?: string;
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(fixedCategory ?? "");
  const [type, setType] = useState("");
  const [band, setBand] = useState("");
  const [sort, setSort] = useState<Sort>("selfpay-asc");

  const list = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const out = items.filter((it) => {
      if (cat && it.category !== cat) return false;
      if (type && it.benefitType !== type) return false;
      if (band === "u5" && it.price >= 50000) return false;
      if (band === "5-10" && (it.price < 50000 || it.price >= 100000)) return false;
      if (band === "10-50" && (it.price < 100000 || it.price >= 500000)) return false;
      if (band === "o50" && it.price < 500000) return false;
      return words.every((w) => it.search.includes(w));
    });
    out.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "benefit-desc") return b.benefit - a.benefit;
      return a.selfPay - b.selfPay;
    });
    return out;
  }, [items, q, cat, type, band, sort]);

  return (
    <div data-explorer>
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-slate-800 sm:col-span-2">
          キーワード
          <input
            type="search"
            className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 px-3 text-base font-normal"
            placeholder="例：宅建、ユーキャン、AI"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        {!fixedCategory && (
          <label className="block text-sm font-bold text-slate-800">
            カテゴリ
            <select className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal" value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="">すべて</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block text-sm font-bold text-slate-800">
          給付区分
          <select className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">すべて</option>
            <option value="ippan">一般教育訓練</option>
            <option value="tokutei">特定一般教育訓練</option>
            <option value="senmon">専門実践教育訓練</option>
          </select>
        </label>
        <label className="block text-sm font-bold text-slate-800">
          価格帯（税込定価）
          <select className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal" value={band} onChange={(e) => setBand(e.target.value)}>
            <option value="">すべて</option>
            <option value="u5">5万円未満</option>
            <option value="5-10">5万円〜10万円未満</option>
            <option value="10-50">10万円〜50万円未満</option>
            <option value="o50">50万円以上</option>
          </select>
        </label>
        <label className="block text-sm font-bold text-slate-800">
          並び順
          <select className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="selfpay-asc">実質自己負担額が安い順</option>
            <option value="price-asc">定価が安い順</option>
            <option value="price-desc">定価が高い順</option>
            <option value="benefit-desc">給付見込額が大きい順</option>
          </select>
        </label>
      </div>
      <p className="mt-3 text-sm text-slate-600" data-explorer-count>{list.length}件</p>
      <ul className="mt-2 grid gap-3 sm:grid-cols-2">
        {list.map((it) => (
          <li key={it.slug}>
            <Link href={"/courses/" + it.slug + "/"} className="block h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-teal-400">
              <div className="flex flex-wrap gap-1.5 text-xs">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{it.categoryName}</span>
                <span className={"rounded-full px-2 py-0.5 font-bold " + (it.benefitType === "senmon" ? "bg-indigo-100 text-indigo-800" : it.benefitType === "tokutei" ? "bg-sky-100 text-sky-800" : "bg-teal-100 text-teal-800")}>{it.typeName}</span>
              </div>
              <p className="mt-2 text-xs text-slate-500 break-anywhere">{it.provider}</p>
              <p className="font-bold text-slate-900 break-anywhere">{it.courseName}</p>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-lg bg-slate-50 p-2"><dt className="text-slate-500">税込定価</dt><dd className="font-bold text-slate-800">{yen(it.price)}</dd></div>
                <div className="rounded-lg bg-amber-50 p-2"><dt className="text-amber-800">給付見込</dt><dd className="font-bold text-amber-700">{yen(it.benefit)}</dd></div>
                <div className="rounded-lg bg-teal-50 p-2"><dt className="text-teal-800">実質負担</dt><dd className="font-extrabold text-teal-700">{yen(it.selfPay)}</dd></div>
              </dl>
            </Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="mt-3 rounded-xl bg-white p-4 text-sm text-slate-600">条件に合う講座がありません。</p>}
    </div>
  );
}
