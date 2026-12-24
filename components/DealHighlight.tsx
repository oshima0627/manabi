import { resolveSlot } from "@/lib/data";

/**
 * 「お得ハイライト」枠。連続配置せず、コンテンツの間に分散して置く（scripts/check-pr-layout.mjs で検査）。
 * ASP提携前（affiliate-links.json の asp が null）は公式URLへ遷移し、広告リンクとは表記しない。
 */
export default function DealHighlight({
  slot,
  badge,
  heading,
  highlightLabel,
  highlightValue,
  body,
  cta,
  renderImpression = true,
}: {
  slot: string;
  badge?: string;
  heading: string;
  highlightLabel: string;
  highlightValue: string;
  body: string;
  cta: string;
  /** カテゴリページでは計測画像をページ末尾で重複なく1回だけ出すため false にする */
  renderImpression?: boolean;
}) {
  const link = resolveSlot(slot);
  if (!link) return null;
  return (
    <aside className="my-6 w-full rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-100 p-4 shadow-sm" aria-label="お得ハイライト" data-pr-slot={slot}>
      <div className="flex flex-wrap items-center gap-2">
        <p className="inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950">お得ハイライト</p>
        {link.isAd && <p className="inline-block rounded-full bg-slate-800 px-2 py-0.5 text-xs font-bold text-white">PR</p>}
      </div>
      <h2 className="mt-2 text-lg font-bold text-slate-900 break-anywhere">{heading}</h2>
      <p className="mt-2 rounded-xl bg-white/80 px-3 py-2">
        <span className="block text-xs text-slate-600">{highlightLabel}</span>
        <span className="block text-2xl font-extrabold text-rose-600 break-anywhere">{highlightValue}</span>
        <span className="block text-xs text-slate-500">{badge ?? ""}</span>
      </p>
      <p className="mt-2 text-sm text-slate-700">{body}</p>
      <a
        href={link.href}
        target="_blank"
        rel={link.isAd ? "nofollow sponsored noopener noreferrer" : "noopener noreferrer"}
        className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white shadow"
      >
        {cta}
        {link.isAd ? "（PR）" : ""}
      </a>
      {renderImpression && link.isAd && link.impressionUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={link.impressionUrl} width={1} height={1} alt="" aria-hidden="true" className="h-px w-px border-0" />
      )}
    </aside>
  );
}
