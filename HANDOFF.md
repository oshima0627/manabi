# HANDOFF

最終更新: **2026-12-23**（初期リリース版。このファイルだけ読めば再開できる状態を保つ。継ぎ足さず書き直す。）

## 1. いま何をしているのか

資格・スクールの給付金＆実質コスト比較サイト「**マナビワリ**」の初期リリース版。

| | |
|---|---|
| 公開URL | https://manabi.nexeed-lab.com/ |
| リポジトリ | github.com/oshima0627/manabi |
| ローカル | `/workspace/manabi` |
| 構成 | Next.js 16 + TypeScript + Tailwind CSS 4、`output: 'export'` → `out/` |
| 配信 | `wrangler.jsonc`（Workers Static Assets、Worker名 `manabi`、`custom_domain: true`） |
| 講座データ | 検証済み20講座（`data/courses.json`、確認日 2026-12-23） |
| ページ | トップ（シミュレーター・検索絞り込み・カテゴリ導線・制度比較）、`/simulator/`、カテゴリ10、講座20、`/guide/`、`/about/`、`/privacy/` |
| Amazon | `affiliateEnabled: false`、`associateTag: "nexeedmanabi-22"`（タグなし検索URL） |
| ASP | `content/affiliate-links.json` の `asp` はすべて `null`（公式URLへ遷移） |

## 2. 検証

- `npm run validate`: OK（20件、検証済み価格・区分と一致）
- `npm test`: 5件合格
- `npm run build`: 成功。postbuild の `check-pr-layout` で広告枠の連続配置なし

## 3. データの注意点

- 保留（未掲載）: アガルート 社労士 速習（公式ページ税込217,800円と明示書税込198,000円が不一致）、RaiseTech AIエンジニア育成コース（公式で給付区分を確認できず）、テックキャンプ、DMM WEBCAMP（公式料金を確認できず）。
- 特定一般の講座は、公式料金まで確認できたものが無いため未掲載。
- 侍エンジニアは LP 上の講座名表記が揺れているため、講座ページに注意書きを出している。
- 給付額は円未満切り捨ての目安。専門実践は1年以内の訓練として年間上限で計算。

## 4. 次にやること

1. Amazonアソシエイトに `manabi.nexeed-lab.com` を登録し、`nexeedmanabi-22` を確認したら `affiliateEnabled: true`
2. スクールASP（もしも・A8.net）の提携が済んだら `content/affiliate-links.json` の `asp` を設定
3. 保留講座の公式確認が取れたら追加
