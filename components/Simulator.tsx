"use client";

import { useMemo, useState } from "react";
import {
  BENEFIT_TYPES,
  calcBenefit,
  checkEligibility,
  scheduleFor,
  yen,
  type BenefitType,
  type Stage,
} from "@/lib/benefit";

export interface Preset {
  slug: string;
  label: string;
  price: number;
  type: BenefitType;
}

export default function Simulator({ presets, initialSlug }: { presets: Preset[]; initialSlug?: string }) {
  const initial = presets.find((p) => p.slug === initialSlug);
  const [preset, setPreset] = useState<string>(initial ? initial.slug : "custom");
  const [priceText, setPriceText] = useState<string>(String(initial ? initial.price : 100000));
  const [type, setType] = useState<BenefitType>(initial ? initial.type : "ippan");
  const [years, setYears] = useState<number>(1);
  const [insured, setInsured] = useState<string>("3");
  const [firstTime, setFirstTime] = useState<boolean>(true);

  const price = useMemo(() => {
    const n = Number(priceText.replace(/[,，\s円]/g, ""));
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }, [priceText]);

  const info = BENEFIT_TYPES[type];
  const results = info.stages.map((s) => ({ s, r: calcBenefit(price, type, s.stage as Stage, years) }));
  const base = results[0].r;
  const elig = checkEligibility(type, Number(insured) || 0, firstTime);
  const steps = scheduleFor(type);

  function onPreset(v: string) {
    setPreset(v);
    const p = presets.find((x) => x.slug === v);
    if (p) {
      setPriceText(String(p.price));
      setType(p.type);
    }
  }

  return (
    <div className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm sm:p-6" data-simulator>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-slate-800">
          講座プリセット
          <select
            className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal"
            value={preset}
            onChange={(e) => onPreset(e.target.value)}
          >
            <option value="custom">自分で入力する</option>
            {presets.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-bold text-slate-800">
          税込受講料（円）
          <input
            className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 px-3 text-base font-normal"
            inputMode="numeric"
            value={priceText}
            onChange={(e) => {
              setPriceText(e.target.value);
              setPreset("custom");
            }}
            aria-describedby="price-help"
          />
          <span id="price-help" className="mt-1 block text-xs font-normal text-slate-500">
            給付の計算対象は、実際に支払った教育訓練経費です（割引・ポイント利用分などは差し引かれます）。
          </span>
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-bold text-slate-800">給付区分</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-3">
            {(Object.values(BENEFIT_TYPES) as (typeof info)[]).map((t) => (
              <label
                key={t.key}
                className={
                  "flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm " +
                  (type === t.key ? "border-teal-600 bg-teal-50 font-bold" : "border-slate-300 bg-white")
                }
              >
                <input
                  type="radio"
                  name="benefitType"
                  value={t.key}
                  checked={type === t.key}
                  onChange={() => {
                    setType(t.key);
                    setPreset("custom");
                  }}
                />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
        {type === "senmon" && (
          <label className="block text-sm font-bold text-slate-800">
            訓練期間（年数）
            <select
              className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
            >
              <option value={1}>1年以内</option>
              <option value={2}>1年超〜2年</option>
              <option value={3}>2年超〜3年</option>
            </select>
            <span className="mt-1 block text-xs font-normal text-slate-500">専門実践の上限は年間上限×年数（最大3年）で目安計算します。</span>
          </label>
        )}
        <label className="block text-sm font-bold text-slate-800">
          雇用保険の加入期間
          <select
            className="mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal"
            value={insured}
            onChange={(e) => setInsured(e.target.value)}
          >
            <option value="0">1年未満</option>
            <option value="1">1年以上2年未満</option>
            <option value="2">2年以上3年未満</option>
            <option value="3">3年以上</option>
          </select>
        </label>
        <fieldset>
          <legend className="text-sm font-bold text-slate-800">受給回数</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {[
              { v: true, l: "初めて" },
              { v: false, l: "2回目以降" },
            ].map((o) => (
              <label
                key={o.l}
                className={
                  "flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm " +
                  (firstTime === o.v ? "border-teal-600 bg-teal-50 font-bold" : "border-slate-300 bg-white")
                }
              >
                <input type="radio" name="firstTime" checked={firstTime === o.v} onChange={() => setFirstTime(o.v)} />
                {o.l}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-600">税込受講料（定価）</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900" data-result-price>{yen(price)}</p>
        </div>
        <div className="rounded-xl bg-amber-50 p-3">
          <p className="text-xs text-amber-900">給付見込額（基本）</p>
          <p className="mt-1 text-xl font-extrabold text-amber-700" data-result-benefit>{yen(base.benefit)}</p>
        </div>
        <div className="rounded-xl bg-teal-600 p-3 text-white">
          <p className="text-xs">実質自己負担額（基本給付後）</p>
          <p className="mt-1 text-2xl font-extrabold" data-result-selfpay>{yen(base.selfPay)}</p>
        </div>
      </div>

      {results.length > 1 && (
        <div className="mt-3 grid gap-2">
          {results.slice(1).map(({ s, r }) => (
            <div key={s.stage} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2 text-sm">
              <span className="font-bold text-slate-800">{s.label}</span>
              <span>
                給付 <b className="text-amber-700">{yen(r.benefit)}</b> ／ 実質負担 <b className="text-teal-700">{yen(r.selfPay)}</b>
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 space-y-1 text-xs leading-relaxed text-slate-600">
        <p>
          計算根拠：{info.name}・基本給付 {Math.round(base.rate * 100)}%
          {base.capped ? "（上限 " + yen(base.cap) + " を適用）" : ""}
          {base.belowMinimum ? "。給付額が4,000円を超えないため支給されません。" : ""}
        </p>
        <p>端数処理は円未満切り捨てで計算した目安です。支給の可否・金額はハローワークが決定します。</p>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 p-3">
        <p className="text-sm font-bold text-slate-800">受給要件の目安</p>
        <p className={"mt-1 text-sm " + (elig.meetsYears ? "text-teal-800" : "text-rose-700")}>{elig.message}</p>
        <p className="mt-1 text-xs text-slate-500">離職者は、離職後1年以内に受講を開始することも条件です。正確な判定はハローワークの支給要件照会で確認できます。</p>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 p-3">
        <p className="text-sm font-bold text-slate-800">手続きスケジュール</p>
        <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-slate-700">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
