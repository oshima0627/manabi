// データ整合性チェック。ビルド前（prebuild）に実行する。
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const errors = [];
const site = read("content/site.json");
const data = read("data/courses.json");
const links = read("content/affiliate-links.json");
const books = read("content/amazon-books.json");

// 調査で確認した税込定価（2026-12-23）。ここを変えるときは公式情報を再確認すること。
const EXPECTED = {
  "agaroot-ai-jinzai-kobetsu": [660000, "senmon"],
  "agaroot-genai-jissen-kobetsu": [660000, "senmon"],
  "samurai-cloud-24w": [649000, "senmon"],
  "foresight-takken-value1": [59800, "ippan"],
  "agaroot-takken-nyumon-full": [107800, "ippan"],
  "ucan-takken": [64000, "ippan"],
  "ucan-boki2": [49000, "ippan"],
  "foresight-fp-value1": [62800, "ippan"],
  "ucan-fp": [66000, "ippan"],
  "agaroot-sharoshi-nyumon-full": [261800, "ippan"],
  "ucan-sharoshi": [79000, "ippan"],
  "agaroot-gyosei-nyumon-full": [327800, "ippan"],
  "ucan-gyosei": [69000, "ippan"],
  "internetacademy-programmer-php": [442244, "ippan"],
  "internetacademy-webdesigner-wp": [893816, "ippan"],
  "berlitz-business-80": [763400, "ippan"],
  "human-iryo-jimu": [47300, "ippan"],
  "human-touroku-hanbaisha": [56100, "ippan"],
  "ucan-touroku-hanbaisha": [54000, "ippan"],
  "ucan-iryo-jimu": [49000, "ippan"],
};

const cats = new Set(site.categories.map((c) => c.slug));
const slugs = new Set();
if (data.courses.length !== 20) errors.push("講座数が20ではありません: " + data.courses.length);
for (const c of data.courses) {
  const id = c.slug;
  if (slugs.has(id)) errors.push("slug重複: " + id);
  slugs.add(id);
  if (!/^[a-z0-9-]+$/.test(id)) errors.push("slug形式不正: " + id);
  for (const k of ["provider", "courseName", "priceSource", "duration", "features", "officialUrl", "checkedAt"]) {
    if (!c[k] || typeof c[k] !== "string") errors.push(id + ": " + k + " がありません");
  }
  if (!cats.has(c.category)) errors.push(id + ": 未定義カテゴリ " + c.category);
  if (!["ippan", "tokutei", "senmon"].includes(c.benefitType)) errors.push(id + ": 給付区分不正");
  if (!Number.isInteger(c.priceYenTaxIncl) || c.priceYenTaxIncl <= 0) errors.push(id + ": 価格不正");
  if (!/^https:\/\//.test(c.officialUrl || "")) errors.push(id + ": 出典URLがhttpsではありません");
  if (c.checkedAt !== "2026-12-23") errors.push(id + ": 確認日が2026-12-23ではありません");
  const exp = EXPECTED[id];
  if (!exp) errors.push(id + ": 検証済みリストにない講座");
  else {
    if (exp[0] !== c.priceYenTaxIncl) errors.push(id + ": 価格が検証値と違います " + c.priceYenTaxIncl);
    if (exp[1] !== c.benefitType) errors.push(id + ": 給付区分が検証値と違います");
  }
  if (!links.slots["course-" + id]) errors.push(id + ": affiliate-links に course スロットがありません");
  if (!books.queries[c.category]) errors.push(id + ": Amazon検索語がありません");
}
for (const id of Object.keys(EXPECTED)) if (!slugs.has(id)) errors.push("検証済み講座が欠けています: " + id);
for (const c of site.categories) {
  if (data.courses.some((x) => x.category === c.slug) && !links.slots["category-" + c.slug]?.official) errors.push("category スロットの official がありません: " + c.slug);
}
for (const [k, s] of Object.entries(links.slots)) {
  if (s.official && !/^https:\/\//.test(s.official)) errors.push("スロット " + k + " の official がhttpsではありません");
}
if (site.associateTag !== "nexeedmanabi-22") errors.push("associateTag が想定と違います");
if (site.origin !== "https://manabi.nexeed-lab.com") errors.push("origin が想定と違います");

if (errors.length) {
  console.error("validate: エラー " + errors.length + "件");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("validate: OK（講座 " + data.courses.length + "件）");
