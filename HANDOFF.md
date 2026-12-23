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
| ASP | A8.net アガルート3講座（宅建・社労士・行政書士）のみ `asp` 設定済み。ほかは `null`（公式URLへ遷移）。§7 参照 |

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
2. スクールASP（もしも・A8.net）で審査中の提携が承認されたら `content/affiliate-links.json` の `asp` を設定（§7）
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
- ASP（もしも・A8.net）の状況は §7 を参照。

## 7. ASP（もしもアフィリエイト・A8.net）状況（2026-12-23）

### もしもアフィリエイト
- メディア「マナビワリ」（ID `711433`）登録済み。メディア審査は**審査中**。
- 提携申請中（6件）:
  - ヒューマンアカデミー通信講座（`5723`）
  - 侍エンジニア（`1421`、`3614`）
  - インターネット・アカデミー（`3639`、`7707`、`5011`）
- もしもに案件なし: フォーサイト、アガルート、ユーキャン、ベルリッツ、AI Academy。
- 承認されたら、対象講座の `course-*` スロット（と、その講座がカテゴリ内で実質負担最小なら `category-*` スロット）に `asp` を設定する。

### A8.net
- 副サイト「マナビワリ」（サイトID `004`）登録済み。リンクの `a8mat` に含まれるサイト識別子は `8NDSH6`。
- アガルートアカデミー（`s00000019260001`）: **提携済み**。サイト004用の講座別リンク3件を本番反映済み。

| 講座 | スロット | 素材ID | 遷移URL | 計測画像 |
|---|---|---|---|---|
| アガルート 宅建 入門フル | `course-agaroot-takken-nyumon-full` | 017 | `https://px.a8.net/svt/ejp?a8mat=4AXJK9+8NDSH6+44M0+61Z82` | `https://www17.a8.net/0.gif?a8mat=4AXJK9+8NDSH6+44M0+61Z82` |
| アガルート 社労士 入門フル | `course-agaroot-sharoshi-nyumon-full` | 010 | `https://px.a8.net/svt/ejp?a8mat=4AXJK9+8NDSH6+44M0+60H7M` | `https://www14.a8.net/0.gif?a8mat=4AXJK9+8NDSH6+44M0+60H7M` |
| アガルート 行政書士 入門フル | `course-agaroot-gyosei-nyumon-full` | 009 | `https://px.a8.net/svt/ejp?a8mat=4AXJK9+8NDSH6+44M0+609HU` | `https://www13.a8.net/0.gif?a8mat=4AXJK9+8NDSH6+44M0+609HU` |

- 表示箇所: 各講座詳細ページの「お得ハイライト」CTA と、カテゴリページ（`/categories/takken/`・`/categories/sharoshi/`・`/categories/gyoseishoshi/`）の比較一覧にあるアガルート講座の行・カード内の「公式ページを見る（PR）」リンク。
- カテゴリのお得ハイライト（`category-*`）はカテゴリ内で実質負担がいちばん小さい講座（宅建はフォーサイト、社労士・行政書士はユーキャン）を指すため、アガルートのリンクは入れていない（リンク先と表示内容の食い違いを避けるため）。
- 計測画像は `asp.impressionUrl` に持たせ、講座ページはハイライト枠内、カテゴリページはページ末尾で1回だけ描画する（スマホ用カードとPC用表の両方にリンクがあるため）。
- ASPリンクには `rel="nofollow sponsored noopener noreferrer"` と「PR」表記が付く。
- 提携審査中（4件）:
  - フォーサイト（`s00000012552001`）
  - ユーキャン（`s00000018254001`）
  - ヒューマンアカデミー通信講座（`s00000011309001`）
  - ヒューマンアカデミー資料請求促進（`s00000012316001`）
