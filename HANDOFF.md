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
| Amazon | `affiliateEnabled: true`、`associateTag: "nexeedmanabi-22"`（2026-12-23 有効化、§6 参照） |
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

## 5. 公開・運用状況（2026-12-23）

- 本番公開済み: Worker `manabi`、カスタムドメイン `manabi.nexeed-lab.com`（Workers domains API で設定）。
- デプロイ方法: このboxでは `npx wrangler deploy` が認証情報なし（CLOUDFLARE_API_TOKEN 未設定）で失敗したため、Cloudflare API の assets 直接アップロード（manifest → バケットアップロード）→ スクリプト PUT → ドメイン紐付けで公開した。設定内容は `wrangler.jsonc` のとおり。
- GitHub: https://github.com/oshima0627/manabi （PUBLIC、姉妹サイトと同じ）、`main` push 済み。
- Search Console: `sc-domain:nexeed-lab.com` に `https://manabi.nexeed-lab.com/sitemap.xml` を送信（2026-12-23 09:06 JST、HTTP 204、送信直後は処理待ち）。
- 本番確認: sitemap の35 URLすべて200。公開直後に数回、一部ページで一時的な500が出たが、その後の連続リクエストと390px/320pxのPlaywright確認では再現せず。

## 6. Amazonアソシエイト有効化（2026-12-23）

- Amazonアソシエイト（ストアID `sunpou-22`）に `https://manabi.nexeed-lab.com/` を追加し、専用トラッキングID `nexeedmanabi-22` を作成済み。
- `content/site.json` の `affiliateEnabled` を `true` に変更。講座・カテゴリページの Amazon 書籍検索リンクに `tag=nexeedmanabi-22` が付き、フッター・プライバシーポリシー・Amazon枠にアソシエイト表記を表示する。
- ASP（もしも・A8.net）は引き続き `content/affiliate-links.json` の `asp` が `null`（公式URLへ遷移）。
