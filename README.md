# マナビワリ

資格・スクールの給付金＆実質コスト比較サイト。教育訓練給付金（一般・特定一般・専門実践）の対象講座について、各社公式の税込定価から給付金を差し引いた実質自己負担額・受給条件・手続きスケジュールを比較する。

- 公開URL: https://manabi.nexeed-lab.com/
- リポジトリ: github.com/oshima0627/manabi
- 構成: Next.js 16（App Router）+ TypeScript + Tailwind CSS 4、`output: "export"` → `out/`
- 配信: Cloudflare Workers Static Assets（`wrangler.jsonc`、Worker名 `manabi`、`custom_domain: true`）

## ディレクトリ

| パス | 中身 |
|---|---|
| `data/courses.json` | 検証済み講座20件（出典URL・確認日・指定番号） |
| `content/site.json` | サイト設定、カテゴリ、Amazon設定（`affiliateEnabled` / `associateTag`） |
| `content/affiliate-links.json` | お得ハイライト枠のリンク先。`asp` が `null` のあいだは `official` へ遷移 |
| `content/amazon-books.json` | カテゴリ別の Amazon 書籍検索語 |
| `lib/benefit.ts` | 給付額・受給要件目安・手続きスケジュールの計算 |
| `scripts/validate.mjs` | データ整合性チェック（prebuild） |
| `scripts/check-pr-layout.mjs` | 広告枠の連続配置チェック（postbuild） |
| `worker/index.js` | ASSETS へ渡すだけの薄い Worker |

## コマンド

```bash
npm ci
npm run validate
npm test
npm run build   # out/ を生成し、続けて連続配置チェック
npx wrangler deploy
```

現在の状況は `HANDOFF.md`、作業ルールは `CLAUDE.md` を見る。
