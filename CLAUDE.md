# CLAUDE.md

## セッションの引き継ぎ

- 始めるとき: `HANDOFF.md` を読む。
- 終わるとき: `HANDOFF.md` を「このファイルだけ読めば再開できる」状態に書き直し、コミットして push する。継ぎ足して長くしない。
- `README.md` はプロジェクトの定義だけを持つ。

## 事実の扱い

- 受講料・給付区分・指定番号は、各社公式サイトまたは公式の教育訓練明示書で確認できたものだけを `data/courses.json` に書く。出典URLと確認日を必ず添える。
- 制度の内容は厚生労働省・ハローワークの公式情報だけを根拠にする。
- 推測で価格・講座・指定状況・ASPリンク・Amazonタグを埋めない。
- 厚労省の教育訓練給付金 検索システムの掲載情報は、利用上の注意で営利目的の転載・再配布が禁じられている。講座データの出典には各社公式ページを使う。

## 広告

- お得ハイライト枠は `components/DealHighlight.tsx`。`content/affiliate-links.json` の `asp` が `null` のあいだは公式URLへ遷移し、PR表記を出さない。
- 広告枠（お得ハイライト・Amazon）を2件以上連続させない。`npm run build` の postbuild で検査する。
- Amazon は `content/site.json` の `affiliateEnabled` が `false` のあいだタグなし検索URL。専用トラッキングIDは `nexeedmanabi-22`。

## ビルドと検証

```bash
npm run validate && npm test && npm run build
```
