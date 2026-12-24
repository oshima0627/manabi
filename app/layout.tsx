import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import site from "@/content/site.json";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: site.name + "｜" + site.tagline, template: "%s｜" + site.name },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "ja_JP",
    images: [{ url: site.defaultOgImage, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
            <Link href="/" className="text-lg font-extrabold text-brand">{site.name}</Link>
            <nav aria-label="メインメニュー" className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-sm">
              <Link href="/simulator/" className="text-slate-700 hover:underline">シミュレーター</Link>
              <Link href="/guide/" className="text-slate-700 hover:underline">給付金ガイド</Link>
              <Link href="/about/" className="text-slate-700 hover:underline">運営者情報</Link>
            </nav>
          </div>
        </header>
        {/* 広告を含む旨をファーストビューで分かるように全ページ上部へ表示（ステマ規制・A8.net のPR表記方針） */}
        <p className="border-b border-slate-100 bg-slate-50 px-4 py-1 text-right text-[11px] leading-tight text-slate-500" data-ad-disclosure>
          <span className="mx-auto block w-full max-w-5xl">PR・広告を含みます</span>
        </p>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
        <footer className="mt-8 border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-5xl space-y-3 px-4 py-6 text-sm text-slate-600">
            <nav aria-label="カテゴリ" className="flex flex-wrap gap-x-4 gap-y-1">
              {site.categories.map((c) => (
                <Link key={c.slug} href={"/categories/" + c.slug + "/"} className="hover:underline">{c.name}</Link>
              ))}
            </nav>
            <nav aria-label="サイト情報" className="flex flex-wrap gap-x-4 gap-y-1">
              {site.nav.map((n) => (
                <Link key={n.path} href={n.path} className="hover:underline">{n.label}</Link>
              ))}
            </nav>
            <p className="text-xs leading-relaxed">
              掲載している受講料・給付区分は、各社公式サイトおよび公式の教育訓練明示書で2026年12月23日に確認した内容です。給付額は制度上の計算による目安で、実際の支給額は割引・ポイント利用等を差し引いた教育訓練経費をもとにハローワークが決定します。申込前に必ず各公式サイトとハローワークで最新の情報をご確認ください。
            </p>
            <p className="text-xs">{site.prBanner}</p>
            {site.affiliateEnabled && <p className="text-xs">{site.amazonDisclosure}</p>}
            <p className="text-center text-xs">© 2026 {site.name}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
