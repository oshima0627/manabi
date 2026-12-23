// ビルド後チェック: out/ の全HTMLで、PR・お得ハイライト枠（data-pr-slot）と Amazon 枠が
// 空白以外を挟まず連続していないこと、各ページに h1 があること、Amazonリンクのタグ有無が設定どおりであることを確認する。
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");
const site = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/site.json"), "utf8"));
const errors = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

// HTMLを出現順のトークン列にする: 枠の開始（aside）と、枠の外にあるテキスト
function tokens(html) {
  const body = html.slice(html.indexOf("<body"));
  const re = /<aside\b[^>]*>|<\/aside>|<script[\s\S]*?<\/script>|<[^>]+>|[^<]+/g;
  const res = [];
  let depth = 0;
  let m;
  while ((m = re.exec(body))) {
    const t = m[0];
    if (/^<aside\b/.test(t)) {
      depth++;
      if (depth === 1) {
        if (/data-pr-slot=/.test(t)) res.push("PR");
        else if (/aria-label="関連資格テキスト"/.test(t)) res.push("AMZ");
      }
      continue;
    }
    if (t === "</aside>") {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth > 0) continue;
    if (/^<script/.test(t) || /^</.test(t)) continue;
    if (t.replace(/&nbsp;|\s/g, "").length > 0) res.push("TEXT");
  }
  return res;
}

const files = walk(out);
let prCount = 0;
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const rel = path.relative(out, f);
  const tk = tokens(html);
  prCount += tk.filter((x) => x === "PR").length;
  for (let i = 1; i < tk.length; i++) {
    const a = tk[i - 1];
    const b = tk[i];
    if ((a === "PR" || a === "AMZ") && (b === "PR" || b === "AMZ")) errors.push(rel + ": 広告枠が連続しています（" + a + "→" + b + "）");
  }
  if (!/<h1[\s>]/.test(html) && !/404/.test(rel)) errors.push(rel + ": h1 がありません");
  const amz = [...html.matchAll(/href="(https:\/\/www\.amazon\.co\.jp\/[^"]*)"/g)].map((x) => x[1]);
  for (const u of amz) {
    const hasTag = /[?&]tag=/.test(u.replace(/&amp;/g, "&"));
    if (site.affiliateEnabled && !u.includes("tag=" + site.associateTag)) errors.push(rel + ": Amazonリンクにタグがありません " + u);
    if (!site.affiliateEnabled && hasTag) errors.push(rel + ": affiliateEnabled=false なのにタグがあります " + u);
  }
}
const coursePages = files.filter((f) => /\/courses\/[^/]+\/index\.html$/.test(f));
if (coursePages.length !== 20) errors.push("講座ページが20ではありません: " + coursePages.length);

if (errors.length) {
  console.error("check-pr-layout: エラー " + errors.length + "件");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("check-pr-layout: OK（HTML " + files.length + "件、お得ハイライト枠 " + prCount + "件、連続配置なし）");
