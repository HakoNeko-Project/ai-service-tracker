# データの決まり

一覧（README.md）は、data/ の中のファイルから scripts/build.mjs で作ります。README.md は手で直しません。

## フォルダ

- data/services/: サービスのデータ。1 項目 1 ファイル。
- data/events/: 更新の記録。年ごとに 1 ファイル（例: 2026.json）。
- data/sources.json: 更新の候補を探すときに見る、公式のページの一覧。
- snapshots/: 日付付きの全体一覧。その日の時点の内容で、あとから更新しません。
- scripts/build.mjs: README.md を作るスクリプト。`node scripts/build.mjs` で動かします。追加の部品は要りません。
- scripts/add-events.mjs: 更新の候補を記録に足すスクリプト。`node scripts/add-events.mjs <候補.json> --check` で点検だけ行い、`--check` を外すと記録に足します。

## 更新の流れ

1. 週に 1 回、ニュースと公式のページから、更新の候補を拾います。
2. 候補の 1 件ごとに、公式のページで日付と内容を確かめます。
3. 運営者が候補を見て、承認したものだけを記録に足します。

## サービス（data/services/*.json）

同じ契約に入る製品は、1 つの項目にまとめます（例: ChatGPT と Codex は OpenAI の項目）。

| 項目 | 意味 |
|---|---|
| id | 項目の名前（英小文字とハイフン）。変えない |
| name | 表示する名前 |
| section | major（主要 AI）か tools（使っている道具） |
| order | 並べる順 |
| products | 中に並べる製品。id、name、category（分類）、summary（概要）、url（公式ページ） |
| billing.free_tier | 無料で使える枠があるか |
| billing.model | 課金の型。subscription（月額や年額）、usage（従量）、both（両方）、one_time（買い切り）、free（無料） |
| billing.note | 課金の型の説明。金額は書かない |
| billing.pricing_url | 公式の料金ページ |
| tracking | 更新として追う範囲 |
| checked.date | 最後に確かめた日 |
| checked.scope | 確かめた範囲（どのページを見たか） |
| checked.note | 確かめたときの注意。未確認の点もここに書く |

## 更新の記録（data/events/*.json）

| 項目 | 意味 |
|---|---|
| date | 起きた日（YYYY-MM-DD）。日が分からないときは YYYY-MM |
| service | サービスの id |
| product | 製品の名前 |
| kind | 種類。model（モデル）、feature（機能）、spec（仕様）、pricing（料金）、end（提供の終了）、rename（改名・統合）、other（その他） |
| summary | 1〜2 文の要約 |
| source_url | 出どころの URL。公式のページを使う |
| source_type | official（公式のページで確かめた）か secondary（報道などでしか確かめられていない） |
| effective_date | 発表の日と、実際に変わる日が違うときだけ書く |
| note | 注意。日付だけ報道による、などを書く |

料金（pricing）と提供の終了（end）の記録では、summary に、変更前、変更後、対象の人、地域を書きます。分からない点は推測で埋めず、note に「未確認」と書きます。

## 載せる基準

- 公式の発表があり、使う人の「できること」か「払う額」が変わる更新だけを載せます。
- 不具合の修正、画面の小さな変更、段階的な提供の細かい経過は載せません。
- ニュースは確かめ始めるきっかけです。載せる前に、公式のページを開いて確かめます。
- 金額は一覧に載せません。値上げなどの記録には、発表の時点の金額を出どころ付きで書きます。

## 仕組み・考え方の題材（data/topics/）

1 つのサービスに収まらない、規格や考え方の動きを、題材ごとに 1 ファイルで持ちます。

| 項目 | 内容 |
|---|---|
| id | 英小文字とハイフン。サービスの id と重ねない |
| name | 題材の名前 |
| type | standard（仕組み。規格や共通の決まり）か concept（考え方） |
| order | 並べる順 |
| summary | これは何か。2〜3 文 |
| status | 今の状況（だれが管理しているか、今の版） |
| links | 公式の資料。name と url |
| adoption | 主要 AI の状況。service（サービスの id）、state（adopted / not_adopted / unknown）、note、source_url |
| checked | 確かめた日（date）、範囲（scope）、注意（note） |

題材の出来事は、更新の記録（data/events/）に、service の代わりに topic（題材の id）を書いて足します。product には、だれの動きかを書きます。種類（kind）は、仕様や文書の公開が spec、ほかの会社の採用が adoption、管理の移管などが other です。

載せる基準: 公式の仕様や文書が出ているか、主要な会社 2 社以上が公式の文書で扱っているもの。うわさや、1 社だけの構想は載せません。
