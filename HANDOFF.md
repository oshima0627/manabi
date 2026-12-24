# HANDOFF

最終更新: **2026-12-25**（初期リリース版。このファイルだけ読めば再開できる状態を保つ。継ぎ足さず書き直す。）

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
| ASP | A8.net アガルート3講座（宅建・社労士・行政書士）とフォーサイト2講座（宅建・FP）が `asp` 設定済み。ほかは `null`（公式URLへ遷移）。§7 参照 |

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

## 7. ASP（もしもアフィリエイト・A8.net）状況（2026-12-25 更新）

### もしもアフィリエイト
- メディア「マナビワリ」（ID `711433`）登録済み。メディア審査は**審査中**。
- 提携申請中（6件）:
  - ヒューマンアカデミー通信講座（`5723`）
  - 侍エンジニア（`1421`、`3614`）
  - インターネット・アカデミー（`3639`、`7707`、`5011`）
- もしもに案件なし: フォーサイト、アガルート、ユーキャン、ベルリッツ、AI Academy。
- 承認されたら、対象講座の `course-*` スロット（と、その講座がカテゴリ内で実質負担最小なら `category-*` スロット）に `asp` を設定する。

### A8.net
- 副サイト「マナビワリ」（サイトID `004`）登録済み。リンクの `a8mat` に含まれるサイト識別子は、アガルートが `8NDSH6`、フォーサイトが `9N3SRU`。
- デプロイ: `main` へ push すると Cloudflare Workers Builds（トリガー `manabi-main`）が自動で本番へ反映する。

### 提携済み・本番反映済み

**アガルートアカデミー（`s00000019260001`）**

| 講座 | スロット | 素材ID | 遷移URL | 計測画像 |
|---|---|---|---|---|
| アガルート 宅建 入門フル | `course-agaroot-takken-nyumon-full` | 017 | `https://px.a8.net/svt/ejp?a8mat=4AXJK9+8NDSH6+44M0+61Z82` | `https://www17.a8.net/0.gif?a8mat=4AXJK9+8NDSH6+44M0+61Z82` |
| アガルート 社労士 入門フル | `course-agaroot-sharoshi-nyumon-full` | 010 | `https://px.a8.net/svt/ejp?a8mat=4AXJK9+8NDSH6+44M0+60H7M` | `https://www14.a8.net/0.gif?a8mat=4AXJK9+8NDSH6+44M0+60H7M` |
| アガルート 行政書士 入門フル | `course-agaroot-gyosei-nyumon-full` | 009 | `https://px.a8.net/svt/ejp?a8mat=4AXJK9+8NDSH6+44M0+609HU` | `https://www13.a8.net/0.gif?a8mat=4AXJK9+8NDSH6+44M0+609HU` |

- 表示箇所: 各講座詳細ページの「お得ハイライト」CTA と、カテゴリページ（`/categories/takken/`・`/categories/sharoshi/`・`/categories/gyoseishoshi/`）の比較一覧にあるアガルート講座の行・カード内の「公式ページを見る（PR）」リンク。

**フォーサイト（`s00000012552001`）** — 2026-12-24 18:44 JST 承認、2026-12-25 本番反映

| 講座 | スロット | 素材ID | 遷移URL | 計測画像 |
|---|---|---|---|---|
| フォーサイト 宅建士 バリューセット1 | `course-foresight-takken-value1`、`category-takken` | 255 | `https://px.a8.net/svt/ejp?a8mat=4BIXKL+9N3SRU+2OUO+7GZN6` | `https://www14.a8.net/0.gif?a8mat=4BIXKL+9N3SRU+2OUO+7GZN6` |
| フォーサイト FP バリューセット1 | `course-foresight-fp-value1`、`category-fp` | 256 | `https://px.a8.net/svt/ejp?a8mat=4BIXKL+9N3SRU+2OUO+7H7CY` | `https://www17.a8.net/0.gif?a8mat=4BIXKL+9N3SRU+2OUO+7H7CY` |

- 素材は合格率の数値を含まないテキスト素材（255: 宅建、256: FP）。サイト側のリンク文言は既存の「公式ページを見る（PR）」等を使い、素材の文言（「高い合格率を誇る…」）は使っていない。
- 表示箇所:
  - `/courses/foresight-takken-value1/`・`/courses/foresight-fp-value1/` のお得ハイライト CTA
  - `/categories/takken/`・`/categories/fp/` のお得ハイライト CTA（カテゴリ内で実質負担最小がフォーサイトのため）と比較一覧のフォーサイト講座の「公式ページを見る（PR）」
  - トップ `/` の宅建お得ハイライト（`category-takken`）
- 講座詳細ページの「公式講座ページ」「公式の給付金対象講座ページ」（出典リンク）は公式URLのまま。

### 表示ルール
- カテゴリのお得ハイライト（`category-*`）はカテゴリ内で実質負担がいちばん小さい講座を指すため、その講座のASPリンクだけを入れる（リンク先と表示内容の食い違いを避けるため）。宅建はフォーサイト、社労士・行政書士はユーキャン。
- 計測画像は `asp.impressionUrl` に持たせる。講座ページ・トップはハイライト枠内で描画。カテゴリページはハイライト枠の計測画像を出さず（`renderImpression={false}`）、ページ末尾で「カテゴリ枠＋各講座枠」の計測画像を素材ごとに重複なく1回ずつ描画する（スマホ用カードとPC用表の両方にリンクがあるため）。
- ASPリンクには `rel="nofollow sponsored noopener noreferrer"` と「PR」表記が付く。
- 全ページのヘッダー直下に控えめな「PR・広告を含みます」を表示（ファーストビューでの広告表記）。

### 提携審査中
- A8.net（3件）:
  - ユーキャン（`s00000018254001`）
  - ヒューマンアカデミー通信講座（`s00000011309001`）
  - ヒューマンアカデミー資料請求促進（`s00000012316001`）

### A8.net「広告掲載URL管理」提出対象URL（メモ）
- フォーサイト（`s00000012552001`）:
  - https://manabi.nexeed-lab.com/
  - https://manabi.nexeed-lab.com/categories/takken/
  - https://manabi.nexeed-lab.com/categories/fp/
  - https://manabi.nexeed-lab.com/courses/foresight-takken-value1/
  - https://manabi.nexeed-lab.com/courses/foresight-fp-value1/
- アガルートアカデミー（`s00000019260001`）:
  - https://manabi.nexeed-lab.com/categories/takken/
  - https://manabi.nexeed-lab.com/categories/sharoshi/
  - https://manabi.nexeed-lab.com/categories/gyoseishoshi/
  - https://manabi.nexeed-lab.com/courses/agaroot-takken-nyumon-full/
  - https://manabi.nexeed-lab.com/courses/agaroot-sharoshi-nyumon-full/
  - https://manabi.nexeed-lab.com/courses/agaroot-gyosei-nyumon-full/
