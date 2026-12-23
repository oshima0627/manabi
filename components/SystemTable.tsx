/** 制度クイック比較。スマホではカード、sm以上では表。 */
const rows = [
  { name: "一般教育訓練", rate: "20%", cap: "上限10万円", add: "なし", years: "初回1年以上／2回目以降3年以上", before: "事前の受給資格確認は不要（支給要件照会は可）", apply: "修了日の翌日から1か月以内" },
  { name: "特定一般教育訓練", rate: "40%", cap: "上限20万円", add: "資格取得等＋就職等で50%（上限25万円）", years: "初回1年以上／2回目以降3年以上", before: "訓練前キャリアコンサルティング＋開始2週間前までの受給資格確認", apply: "修了日の翌日から1か月以内" },
  { name: "専門実践教育訓練", rate: "50%", cap: "年間上限40万円", add: "資格取得等＋就職等で70%（年間上限56万円）、さらに賃金5%以上上昇で80%（年間上限64万円）", years: "初回2年以上／2回目以降3年以上", before: "訓練前キャリアコンサルティング＋開始2週間前までの受給資格確認", apply: "6か月ごとの期間の末日（修了時は修了日）の翌日から1か月以内" },
];

export default function SystemTable() {
  return (
    <div>
      <div className="grid gap-3 sm:hidden">
        {rows.map((r) => (
          <div key={r.name} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-bold text-slate-900">{r.name}</p>
            <p className="mt-1 text-2xl font-extrabold text-teal-700">{r.rate}<span className="ml-2 text-sm font-bold text-slate-600">{r.cap}</span></p>
            <dl className="mt-2 space-y-1 text-sm">
              <div><dt className="inline font-bold text-slate-700">追加給付：</dt><dd className="inline text-slate-700">{r.add}</dd></div>
              <div><dt className="inline font-bold text-slate-700">加入期間：</dt><dd className="inline text-slate-700">{r.years}</dd></div>
              <div><dt className="inline font-bold text-slate-700">受講前：</dt><dd className="inline text-slate-700">{r.before}</dd></div>
              <div><dt className="inline font-bold text-slate-700">申請期限：</dt><dd className="inline text-slate-700">{r.apply}</dd></div>
            </dl>
          </div>
        ))}
      </div>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse rounded-xl bg-white text-sm">
          <thead>
            <tr className="bg-teal-700 text-left text-white">
              <th className="p-2">区分</th><th className="p-2">基本給付</th><th className="p-2">追加給付</th><th className="p-2">雇用保険加入期間</th><th className="p-2">受講前の手続き</th><th className="p-2">申請期限</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-slate-200 align-top">
                <th className="p-2 text-left font-bold">{r.name}</th><td className="p-2">{r.rate}（{r.cap}）</td><td className="p-2">{r.add}</td><td className="p-2">{r.years}</td><td className="p-2">{r.before}</td><td className="p-2">{r.apply}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
