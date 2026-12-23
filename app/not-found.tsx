import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-10 text-center">
      <h1 className="text-2xl font-extrabold text-slate-900">ページが見つかりません</h1>
      <p className="mt-3 text-sm"><Link href="/" className="text-teal-700 underline">トップページへ戻る</Link></p>
    </div>
  );
}
