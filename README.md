# AI サービスの一覧と更新履歴

主要な AI サービスと、運営者が使っている道具について、概要、課金の型、更新の履歴をまとめています。

- 最後に確かめた日: 2026-12-11
- 金額は載せていません。最新の金額は、各サービスの公式の料金ページを見てください。
- このページは data/ の中のデータから自動で作っています。決まりは [SCHEMA.md](SCHEMA.md) にあります。

## 一覧

### 主要 AI

| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |
|---|---|---|---|---|---|
| [OpenAI](#openai) | ChatGPT、Codex | 汎用の対話、コーディング | あり | 月額・年額 | 2026-12-11 |
| [Anthropic](#anthropic) | Claude、Claude Code | 汎用の対話、コーディング | あり | 月額・年額 | 2026-12-11 |
| [Google](#google) | Gemini | 汎用の対話 | あり | 月額・年額 | 2026-12-11 |
| [Microsoft](#microsoft) | Microsoft Copilot | 汎用の対話 | あり | 月額・年額 | 2026-12-11 |
| [xAI](#xai) | Grok、Grok Build（旧 Cursor） | 汎用の対話、コーディング | あり | 月額・年額 | 2026-12-11 |

### 使っている道具

| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |
|---|---|---|---|---|---|
| [Whisper](#whisper) | Whisper（公開版） | 音声 | あり | 無料 | 2026-12-11 |
| [DaVinci Resolve Studio](#davinci-resolve) | DaVinci Resolve Studio | 動画編集 | あり | 買い切り | 2026-12-11 |

## 最近の更新

| 日付 | 項目 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-12 | OpenAI | Codex | 仕様 | ChatGPT と Codex で、利用の上限を共有する形になった。 ※日付は「12 月から」という記載のみ。 | [公式](https://openai.com/api/pricing/) |
| 2026-11-30 | xAI | Grok Build | 改名・統合 | Cursor が Grok Build に改名した。料金は Grok の契約に統合された。 ※改名は cursor.com の掲示で確認。日付は第三者の記事による。 | [公式](https://cursor.com/) |
| 2026-09-24 | OpenAI | Sora | 提供の終了 | 動画生成の Sora の API が終了した。Web とアプリは 2026-04-26 に終了済み。 | [公式](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |
| 2026-09-08 | OpenAI | ChatGPT | 機能 | 画像生成の ChatGPT Images 2.5 が公開された。 | [公式](https://openai.com/index/introducing-chatgpt-images-2-5/) |
| 2026-08-26 | Whisper | Whisper（API 版） | 提供の終了 | API 版（whisper-1）の廃止が通知された。公開版は続く。（適用は 2027-02-26） | [公式](https://developers.openai.com/api/docs/deprecations) |
| 2026-08-14 | xAI | Grok Build | その他 | Cursor が SpaceX の傘下に入った。 | [公式](https://cursor.com/) |
| 2026-08-09 | OpenAI | ChatGPT Atlas | 提供の終了 | AI ブラウザの ChatGPT Atlas が終了した。機能は ChatGPT と Codex に引き継がれる。 ※終了は公式ヘルプで確認。日付は報道による。 | [公式](https://help.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work) |
| 2026-07 | Google | Gemini Notebook | 改名・統合 | NotebookLM が Gemini Notebook に改名した。 | [公式](https://notebook.google/) |
| 2026-06-18 | Google | Gemini CLI | 提供の終了 | Gemini CLI の個人向けの提供が終了し、Antigravity CLI に移行した。企業向けは続く。 | [公式](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) |
| 2026-05-12 | OpenAI | ChatGPT | 提供の終了 | 画像生成の DALL-E 2 と 3 の API が終了した。 | [公式](https://developers.openai.com/api/docs/deprecations) |
| 2026-04-26 | OpenAI | Sora | 提供の終了 | 動画生成の Sora の Web とアプリが終了した。 | [公式](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |

## 全体一覧（日付付き）

上の一覧に載せていないサービスも含めて、分類ごとに見渡す資料です。その日の時点の内容で、あとから更新はしません。

- [2026-12-11 時点の全体一覧](snapshots/2026-12-11.md)

## 項目ごとの詳しい内容

<a id="openai"></a>

### OpenAI

- **[ChatGPT](https://chatgpt.com/)**（汎用の対話）: 文章、調べもの、画像、コードまで広く使える対話 AI。
- **[Codex](https://openai.com/codex/)**（コーディング）: ChatGPT の契約で使える、コード作業用の AI エージェント。

- 課金の型: 個人は Go・Plus・Pro の月額。法人は Business（席ごと）と Enterprise。Codex は Plus 以上の契約に含まれ、ChatGPT と利用の上限を共有する。 [公式の料金ページ](https://chatgpt.com/ja-JP/pricing)
- 追う範囲: ChatGPT と Codex のモデル、機能、プラン、提供の終了。API だけの変更は載せない。
- 確かめた日と範囲: 2026-12-11、日本語の料金ページ、Codex の製品ページ

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12 | Codex | 仕様 | ChatGPT と Codex で、利用の上限を共有する形になった。 ※日付は「12 月から」という記載のみ。 | [公式](https://openai.com/api/pricing/) |
| 2026-09-24 | Sora | 提供の終了 | 動画生成の Sora の API が終了した。Web とアプリは 2026-04-26 に終了済み。 | [公式](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |
| 2026-09-08 | ChatGPT | 機能 | 画像生成の ChatGPT Images 2.5 が公開された。 | [公式](https://openai.com/index/introducing-chatgpt-images-2-5/) |
| 2026-08-09 | ChatGPT Atlas | 提供の終了 | AI ブラウザの ChatGPT Atlas が終了した。機能は ChatGPT と Codex に引き継がれる。 ※終了は公式ヘルプで確認。日付は報道による。 | [公式](https://help.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work) |
| 2026-05-12 | ChatGPT | 提供の終了 | 画像生成の DALL-E 2 と 3 の API が終了した。 | [公式](https://developers.openai.com/api/docs/deprecations) |
| 2026-04-26 | Sora | 提供の終了 | 動画生成の Sora の Web とアプリが終了した。 | [公式](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |

<a id="anthropic"></a>

### Anthropic

- **[Claude](https://claude.com/ja)**（汎用の対話）: 長文の読み書きとコード作成に強い対話 AI。
- **[Claude Code](https://claude.com/product/claude-code)**（コーディング）: 端末、IDE、Web で動く、コード作業用の AI エージェント。

- 課金の型: 個人は Pro・Max・Ultra の月額。法人は Team（席ごと）と Enterprise。Claude Code は無料プランでは使えず、Pro 以上に含まれる。 [公式の料金ページ](https://claude.com/ja-jp/pricing)
- 追う範囲: Claude と Claude Code のモデル、機能、プラン、提供の終了。API だけの変更は載せない。
- 確かめた日と範囲: 2026-12-11、日本語の料金ページ、Claude Code の製品ページ

更新の記録は、まだありません。

<a id="google"></a>

### Google

- **[Gemini](https://gemini.google/)**（汎用の対話）: Google の対話 AI。Google のサービスと連携する。

- 課金の型: 個人は Google AI Plus・Pro・Ultra の月額。法人は Google Workspace のプランに含まれる。 [公式の料金ページ](https://gemini.google/jp/subscriptions/?hl=ja-JP)
- 追う範囲: Gemini のアプリのモデル、機能、プラン、提供の終了。Gemini の名前が付く関連の製品（Gemini Notebook、開発者向けの道具）は、改名と終了だけ載せる。
- 確かめた日と範囲: 2026-12-11、日本向けのプランのページ

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-07 | Gemini Notebook | 改名・統合 | NotebookLM が Gemini Notebook に改名した。 | [公式](https://notebook.google/) |
| 2026-06-18 | Gemini CLI | 提供の終了 | Gemini CLI の個人向けの提供が終了し、Antigravity CLI に移行した。企業向けは続く。 | [公式](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) |

<a id="microsoft"></a>

### Microsoft

- **[Microsoft Copilot](https://www.microsoft.com/ja-jp/microsoft-365-copilot/pricing/individuals)**（汎用の対話）: Microsoft の個人向け AI アシスタント。Office のアプリにも入る。

- 課金の型: 無料で使える。Office のアプリとの連携は Microsoft 365 の個人向けの契約に含まれ、AI の使用量に上限がある。法人向けは別の製品（Microsoft 365 Copilot）。 [公式の料金ページ](https://www.microsoft.com/ja-jp/microsoft-365-copilot/pricing/individuals)
- 追う範囲: 個人向けの Microsoft Copilot の機能、プラン、名前の変更。法人向けの Microsoft 365 Copilot は、個人向けに関わる変更だけ載せる。
- 確かめた日と範囲: 2026-12-11、日本語の個人向けの料金ページ
- 注意: 個人向けと法人向けでアプリの名前が同じ（Microsoft Copilot）になった。Microsoft の資料どうしで、法人向けの名前の書き方がそろっていない。

更新の記録は、まだありません。

<a id="xai"></a>

### xAI

- **[Grok](https://grok.com/)**（汎用の対話）: xAI の対話 AI。X と連携し、画像と動画の生成もできる。
- **[Grok Build（旧 Cursor）](https://cursor.com/)**（コーディング）: AI コーディング用のエディタとエージェント。

- 課金の型: 個人は Plus・Premium・Super・Ultra の月額。1 つの契約に Grok、Grok Build、X の特典が入る。動画の生成は Premium 以上。Grok Build で他社のモデルを使う分は別料金。チーム向けと Enterprise がある。 [公式の料金ページ](https://grok.com/pricing)
- 追う範囲: Grok と Grok Build のモデル、機能、プラン、提供の終了。
- 確かめた日と範囲: 2026-12-11、料金ページ（英語、ドル建て）、cursor.com の掲示
- 注意: 料金ページは、自動の取得では開けず、ブラウザで開いて確かめた。発表のページ（x.ai）は未確認。

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-11-30 | Grok Build | 改名・統合 | Cursor が Grok Build に改名した。料金は Grok の契約に統合された。 ※改名は cursor.com の掲示で確認。日付は第三者の記事による。 | [公式](https://cursor.com/) |
| 2026-08-14 | Grok Build | その他 | Cursor が SpaceX の傘下に入った。 | [公式](https://cursor.com/) |

<a id="whisper"></a>

### Whisper

- **[Whisper（公開版）](https://github.com/openai/whisper)**（音声）: 音声を文字にする OpenAI のモデル。手元の PC で動かせる。

- 課金の型: 公開版は無料（MIT ライセンス）で、自分の PC で動かす。OpenAI の API 版は従量で、2027-02-26 に終了の予定。 料金ページなし
- 追う範囲: 公開版のモデルの追加、対応する環境、ライセンスの変更。API 版は終了に関わる変更だけ載せる。
- 確かめた日と範囲: 2026-12-11、GitHub のリポジトリ、OpenAI の開発者向けの廃止予定のページ

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-08-26 | Whisper（API 版） | 提供の終了 | API 版（whisper-1）の廃止が通知された。公開版は続く。（適用は 2027-02-26） | [公式](https://developers.openai.com/api/docs/deprecations) |

<a id="davinci-resolve"></a>

### DaVinci Resolve Studio

- **[DaVinci Resolve Studio](https://www.blackmagicdesign.com/jp/products/davinciresolve)**（動画編集）: 動画編集ソフト。文字起こしからの編集や被写体の切り抜きなど、AI の機能は有料版の Studio に多い。

- 課金の型: 無料版がある。Studio は買い切り。 [公式の料金ページ](https://www.blackmagicdesign.com/jp/products/davinciresolve)
- 追う範囲: AI の機能の追加と廃止、Studio 限定の条件、必要な環境。ふつうの編集機能の更新は載せない。
- 確かめた日と範囲: 2026-12-11、日本語の製品ページ
- 注意: ページの記載では、現行はバージョン 21。

更新の記録は、まだありません。
