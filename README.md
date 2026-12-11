# AI サービスの一覧と更新履歴

主要な AI サービスと、運営者が使っている道具について、概要、課金の型、更新の履歴をまとめています。サービスをまたぐ仕組みや考え方の動きも、別の枠で追っています。

- 最後に確かめた日: 2026-12-11
- 金額は載せていません。最新の金額は、各サービスの公式の料金ページを見てください。
- このページは data/ の中のデータから自動で作っています。決まりは [SCHEMA.md](SCHEMA.md) にあります。

## 一覧

### 主要 AI

| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |
|---|---|---|---|---|---|
| [OpenAI](#openai) | ChatGPT、Codex、dots | 汎用の対話、コーディング、エージェント | あり | 月額・年額 | 2026-12-11 |
| [Anthropic](#anthropic) | Claude、Claude Code、Claude Duet | 汎用の対話、コーディング、エージェント | あり | 月額・年額 | 2026-12-11 |
| [Google](#google) | Gemini | 汎用の対話 | あり | 月額・年額 | 2026-12-11 |
| [Microsoft](#microsoft) | Microsoft Copilot | 汎用の対話 | あり | 月額・年額 | 2026-12-11 |
| [xAI（現 SpaceX Super Intelligence）](#xai) | Grok、Grok Build（旧 Cursor） | 汎用の対話、コーディング | あり | 月額・年額 | 2026-12-11 |

### 使っている道具

| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |
|---|---|---|---|---|---|
| [Whisper](#whisper) | Whisper（公開版） | 音声 | あり | 無料 | 2026-12-11 |
| [DaVinci Resolve Studio](#davinci-resolve) | DaVinci Resolve Studio | 動画編集 | あり | 買い切り | 2026-12-11 |

### 仕組み・考え方の動き

1 つのサービスに収まらない、業界の仕組みや考え方の動きです。6 つの分類で記録しています。

| 分類 | 入るもの | 題材 | 記録 |
|---|---|---|---|
| [規格・共通の決まり](#category-standard) | AI どうし、AI と道具をつなぐ決まりと、その採用 | [MCP](#mcp)、[エージェントのスキル](#agent-skills) | 11 件 |
| [規制・法律](#category-regulation) | 法律、当局の手引き、裁判所の判断 | — | まだありません |
| [安全](#category-safety) | 公的な機関や各社の、安全の枠組みや方針 | — | まだありません |
| [業界の取り決め](#category-industry) | 団体の設立、標準の寄贈、会社どうしの合意 | — | 2 件 |
| [LLM の技術と考え方](#category-llm) | モデルの作り方、動き方、性質についての新しい考え方 | — | まだありません |
| [使い方の考え方](#category-practice) | LLM をどう使い、どう組み込むかの言葉や進め方 | [コンテキストエンジニアリング](#context-engineering) | 4 件 |

### 仕組み・考え方の題材

動きが続くものは、題材として 1 つのページにまとめています。

| 題材 | 分類 | 採り入れている主要 AI | 確かめた日 |
|---|---|---|---|
| [MCP（Model Context Protocol）](#mcp) | 規格・共通の決まり | OpenAI、Anthropic、Google、Microsoft、xAI | 2026-12-11 |
| [エージェントのスキル（Agent Skills）](#agent-skills) | 規格・共通の決まり | OpenAI、Anthropic、Google、Microsoft | 2026-12-11 |
| [コンテキストエンジニアリング](#context-engineering) | 使い方の考え方 | OpenAI、Anthropic、Google、Microsoft | 2026-12-11 |

## 最近の更新

| 日付 | 項目 | 製品・だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-12 | OpenAI | Codex | 仕様 | ChatGPT と Codex で、利用の上限を共有する形になった。 ※対象は Plus、Pro、Business。開始は「12 月」という記載のみで、日付は未確認。 | [公式](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage) |
| 2026-12-10 | Anthropic | Claude Code | 料金 | 契約者が Claude Code の高速モードを使った分は、利用クレジットから引かれるようになった。 ※対象のプランの細かい範囲は記載がない。 | [公式](https://code.claude.com/docs/en/changelog) |
| 2026-12-10 | Anthropic | Claude Duet | 仕様 | Claude Duet の研究プレビューを終え、順番待ちをなくした。150 を超える国で、Pro、Max、Ultra、Team のプランから使える。iOS、Android、Mac、Web に対応する。EEA、英国、スイスはまだ対象外。 | [公式](https://claude.com/resources/articles/claude-duet-waitlist-lifted) |
| 2026-12-08 | Google | Gemini（Nano Banana 3） | モデル | 画像を作って編集するモデル Nano Banana 3 を公開した。無料の利用者を含め、Gemini アプリで使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) |
| 2026-12-02 | OpenAI | ChatGPT（dots） | 仕様 | dots を、対応している地域の 18 歳以上の Plus の利用者にも使えるようにした。Pro の利用者は、EEA、英国、スイスでも使えるようになった。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-12-02 | Google | Gemini（Gemini 4 Live） | モデル | リアルタイムの音声のモデル Gemini 4 Live を公開した。Gemini アプリでは、すべての利用者に出す。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) |
| 2026-12-01 | Microsoft | Microsoft Copilot | 仕様 | 米国とカナダの Microsoft 365 Premium と Pro で、Copilot の Cowork と Code に週ごとの利用の上限が付いた。Personal と Family では、この 2 つは使えない。 ※プランごとの違いは公式のページで確認。12 月 1 日からという日付は報道による。日本での扱いは未確認。 | [報道](https://support.microsoft.com/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions) |
| 2026-11-30 | xAI（現 SpaceX Super Intelligence） | Grok Build | 改名・統合 | Cursor が Grok Build に改名した。料金は Grok の契約に統合された。 ※改名は cursor.com の掲示で確認。日付は第三者の記事による。 | [公式](https://cursor.com/) |
| 2026-11-26 | Anthropic | Claude Duet | 仕様 | Claude Duet の研究プレビューが、日本、インド、ブラジル、インドネシアに広がった。順番待ちに登録していた Pro、Max、Ultra の利用者に招待が届き始めた。 ※公式のページには国の名前がなく、ITmedia の記事による。 | [報道](https://www.itmedia.co.jp/aiplus/article/2611/26/2000003483/) |
| 2026-11-24 | Anthropic | Claude（Install as app） | 機能 | アーティファクトを Mac と Windows のアプリとして入れられる Install as app を、すべてのプランにベータで出し始めた。 | [公式](https://claude.com/resources/articles/install-as-app) |
| 2026-11-24 | Anthropic | Claude、Claude Code（MCP） | 機能 | MCP の Tasks と Elicitation を、Pro、Max、Ultra に正式に提供した。スキルを MCP で配る Skills over MCP は公開ベータで始めた。 | [公式](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) |
| 2026-11-24 | MCP（Model Context Protocol） | Google（Workspace） | 採用 | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントからの利用は、MCP サーバーを通す形に寄せる。（適用は 2027-02-01） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2026-11-23 | OpenAI | ChatGPT | モデル | GPT-6.2 を、Plus、Pro、Business、Enterprise に提供した。 ※Codex には 11 月 20 日に入った。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-19 | Google | Gemini（Mac の操作） | 機能 | Mac 向けの Gemini アプリが、Mac を代わりに操作する computer use に対応した。米国の英語版から、Google AI Plus、Pro、Ultra の 18 歳以上の利用者に出す。 | [公式](https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/) |
| 2026-11-18 | Google | Gemini（Gemini 4 Neon） | モデル | モデル Gemini 4 Neon を公開した。Gemini アプリでは、Google AI Pro と Ultra の契約者が選んで使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) |
| 2026-11-17 | Google | Gemini | モデル | 新しいモデル Gemini 4 Hydrogen で動く Gemini Task を、日本を含む 6 か国で無料で提供した。 ※買い物や電話の代行などの機能は、主に米国と英語が対象。 | [公式](https://gemini.google/release-notes/) |
| 2026-11-17 | OpenAI | ChatGPT、Codex（GPT-6.2） | モデル | GPT-6.2 Astra と GPT-6.2 Sol を、ChatGPT Work と Codex で選べるようにした（プレビュー）。Plus と Pro の利用者が対象。通常のチャットのモデルは変えなかった。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-13 | OpenAI | ChatGPT Wallet | 機能 | エージェントの dots に買い物の支払いを任せる ChatGPT Wallet を、米国の 18 歳以上の Pro の利用者に出し始めた。2026-12-02 に米国の Plus にも広げた。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-13 | Google | Gemini（Google Wallet） | 機能 | Gemini に Google Wallet をつなぎ、支出のグラフや定期の支払いの確認ができるようにした。米国の Gemini アプリの利用者が対象。 | [公式](https://blog.google/innovation-and-ai/products/gemini-app/google-wallet-gemini-app/) |
| 2026-11-12 | Google | Gemini（Gemini 4 Hydrogen） | モデル | 速さを重んじたふだん使いのモデル Gemini 4 Hydrogen を公開した。Gemini アプリでは、無料の利用者も使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |

## これからの予定

予告された終了、切り替え、施行のうち、2026-12-11 以降のものです。

| 予定の日 | 項目 | 製品・だれの動きか | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12-11 | OpenAI | ChatGPT | 音声の会話の機能（Advanced voice と Standard voice）を終了すると予告した。（発表は 2026-11-10） | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-12-11 | OpenAI | ChatGPT（カスタム GPT） | カスタム GPT をすべてのプランで終了し、プラグインへ移す道を用意すると予告した。終了の予定は 2026-12-11。（発表は 2026-09-11） | [公式](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq) |
| 2026-12-14 | Anthropic | Claude Design | Claude Design を Claude の中に移し、単体の claude.ai/design は 2026-12-14 まで使えると案内した。Docs、Slides、Design は、無料を含むすべてのプランでベータを終えた。（発表は 2026-10-08） | [公式](https://claude.com/changelog/docs-slides-design-out-of-beta) |
| 2027-02-01 | MCP（Model Context Protocol） | Google（Workspace） | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントからの利用は、MCP サーバーを通す形に寄せる。（発表は 2026-11-24） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2027-02-26 | Whisper | Whisper（API 版） | API 版（whisper-1）の廃止が通知された。公開版は続く。（発表は 2026-08-26） | [公式](https://developers.openai.com/api/docs/deprecations) |

## 全体一覧（日付付き）

上の一覧に載せていないサービスも含めて、分類ごとに見渡す資料です。その日の時点の内容で、あとから更新はしません。

- [2026-12-11 時点の全体一覧](snapshots/2026-12-11.md)

## 項目ごとの詳しい内容

<a id="openai"></a>

### OpenAI

- **[ChatGPT](https://chatgpt.com/)**（汎用の対話）: 文章、調べもの、画像、コードまで広く使える対話 AI。
- **[Codex](https://openai.com/codex/)**（コーディング）: ChatGPT の契約で使える、コード作業用の AI エージェント。
- **[dots](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)**（エージェント）: ChatGPT の契約で使える、自分から動くエージェント。Plus、Pro、Business Premium の利用者に出ている。

- 課金の型: 個人は Go・Plus・Pro の月額。法人は Business（席ごと）と Enterprise。Codex は Plus 以上の契約に含まれ、ChatGPT と利用の上限を共有する。 [公式の料金ページ](https://chatgpt.com/ja-JP/pricing)
- 追う範囲: ChatGPT、Codex、dots のモデル、機能、プラン、提供の終了。API だけの変更は載せない。
- 確かめた日と範囲: 2026-12-11、日本語の料金ページ、Codex の製品ページ、ChatGPT のリリースノート
- 注意: dots は、リリースノートの項目（2026-09-29、2026-12-02）で確かめた。専用の製品ページは未確認。

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12 | Codex | 仕様 | ChatGPT と Codex で、利用の上限を共有する形になった。 ※対象は Plus、Pro、Business。開始は「12 月」という記載のみで、日付は未確認。 | [公式](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage) |
| 2026-12-02 | ChatGPT（dots） | 仕様 | dots を、対応している地域の 18 歳以上の Plus の利用者にも使えるようにした。Pro の利用者は、EEA、英国、スイスでも使えるようになった。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-23 | ChatGPT | モデル | GPT-6.2 を、Plus、Pro、Business、Enterprise に提供した。 ※Codex には 11 月 20 日に入った。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-17 | ChatGPT、Codex（GPT-6.2） | モデル | GPT-6.2 Astra と GPT-6.2 Sol を、ChatGPT Work と Codex で選べるようにした（プレビュー）。Plus と Pro の利用者が対象。通常のチャットのモデルは変えなかった。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-13 | ChatGPT Wallet | 機能 | エージェントの dots に買い物の支払いを任せる ChatGPT Wallet を、米国の 18 歳以上の Pro の利用者に出し始めた。2026-12-02 に米国の Plus にも広げた。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-11-10 | ChatGPT | 提供の終了 | 音声の会話の機能（Advanced voice と Standard voice）を終了すると予告した。（適用は 2026-12-11） ※実際に終了したかは未確認。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-10-29 | ChatGPT Pro | 仕様 | Pro 100 と Pro 500 に含まれる Work と Codex の利用枠を 2 倍にした。Pro 200 の利用枠を減らす予定は取りやめた。 ※Business Premium の枠も増やすとあるが、倍率は確かめられていない。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-10-26 | ChatGPT、Codex（GPT-6.1 Terra） | モデル | 中型のモデル GPT-6.1 Terra を、Plus、Pro、Business、Enterprise、Edu の ChatGPT Work と Codex で使えるようにした。プランの利用の上限は変えていない。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-10-16 | ChatGPT（GPT-6 Pro） | 機能 | GPT-6 Pro で、1 つの作業の別々の部分を、複数のエージェントが並行して進められるようにした。対象は Pro の利用者。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-10-16 | ChatGPT Slides | 機能 | スライドを作って共同で編集し、発表できる ChatGPT Slides を出した。対象は、Space を使える Pro、Business、Enterprise の一部の利用者。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-10-15 | ChatGPT（音声） | モデル | 音声の会話に GPT-Live-1.1 を出し始めた。日本語、韓国語、フランス語、ドイツ語などの声を加えた。 ※対象のプランと地域は書かれていない。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-10-07 | ChatGPT | モデル | GPT-6 を公開した。Free と Go は GPT-6 Luna、Plus 以上は GPT-6 Sol を使う。 ※Free と Go への提供は 10 月 8 日から。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-09-29 | ChatGPT | 料金 | 月額 500 ドルの Pro のプランを新しく作った。月額 200 ドルの Pro は、利用の枠を変えて続く。同じ日に Codex Cloud も公開した。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-09-29 | ChatGPT（dots） | 機能 | 自分から動くエージェント dots を、18 歳以上の Pro と Business Premium の利用者に出し始めた。Pro では EEA、スイス、英国が対象外だった。 ※リリースノートの 2026-09-29 の項目による。これより前の案内があるかは未確認。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-09-24 | Sora | 提供の終了 | 動画生成の Sora の API が終了した。Web とアプリは 2026-04-26 に終了済み。 | [公式](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |
| 2026-09-11 | ChatGPT（カスタム GPT） | 提供の終了 | カスタム GPT をすべてのプランで終了し、プラグインへ移す道を用意すると予告した。終了の予定は 2026-12-11。（適用は 2026-12-11） ※予告の日は ChatGPT のリリースノートによる。延期が認められた Enterprise などは 2027-02-28。 | [公式](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq) |
| 2026-09-08 | ChatGPT | 機能 | 画像生成の ChatGPT Images 2.5 が公開された。 | [公式](https://openai.com/index/introducing-chatgpt-images-2-5/) |
| 2026-08-09 | ChatGPT Atlas | 提供の終了 | AI ブラウザの ChatGPT Atlas が終了した。機能は ChatGPT と Codex に引き継がれる。 ※終了は公式ヘルプで確認。日付は報道による。 | [公式](https://help.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work) |
| 2026-07-09 | ChatGPT | 機能 | 作業を任せられるエージェントの機能 ChatGPT Work を公開した。まず Pro、Enterprise、Edu などに提供し、Plus と Business はあとで足す。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-05-12 | ChatGPT | 提供の終了 | 画像生成の DALL-E 2 と 3 の API が終了した。 | [公式](https://developers.openai.com/api/docs/deprecations) |
| 2026-04-26 | Sora | 提供の終了 | 動画生成の Sora の Web とアプリが終了した。 | [公式](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |
| 2026-04-21 | ChatGPT | モデル | 画像生成の ChatGPT Images 2.0 を、すべてのプランに公開した。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-04-09 | ChatGPT | 料金 | 月額 100 ドルの Pro のプランを新しく作った。 ※同じ日に Plus の利用量も調整された。調整の中身は未確認。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-03-05 | ChatGPT | モデル | GPT-5.4 Thinking を公開した。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-02-13 | ChatGPT | 提供の終了 | GPT-4o、GPT-4.1、GPT-4.1 mini、o4-mini、GPT-5 を ChatGPT で使えなくした。 ※1 月 29 日に予告していた。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-02-02 | Codex | 機能 | 複数のコーディングエージェントを並べて管理できる、Codex の Mac 向けアプリを公開した。 | [公式](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |

<a id="anthropic"></a>

### Anthropic

- **[Claude](https://claude.com/ja)**（汎用の対話）: 長文の読み書きとコード作成に強い対話 AI。
- **[Claude Code](https://claude.com/product/claude-code)**（コーディング）: 端末、IDE、Web で動く、コード作業用の AI エージェント。
- **[Claude Duet](https://claude.com/resources/articles/claude-duet)**（エージェント）: 気にかけるべきことを知らせ、頼まれた作業を進める、自分から動くエージェントのアプリ。Pro、Max、Ultra、Team のプランで使える。

- 課金の型: 個人は Pro・Max・Ultra の月額。法人は Team（席ごと）と Enterprise。Claude Code は無料プランでは使えず、Pro 以上に含まれる。 [公式の料金ページ](https://claude.com/ja-jp/pricing)
- 追う範囲: Claude、Claude Code、Claude Duet のモデル、機能、プラン、提供の終了。API だけの変更は載せない。
- 確かめた日と範囲: 2026-12-11、日本語の料金ページ、Claude Code の製品ページ、Claude Duet の案内の記事
- 注意: Claude Duet は、EEA、英国、スイスではまだ使えない（2026-12-10 の案内）。日本で使えることは、報道（ITmedia）による。

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12-10 | Claude Code | 料金 | 契約者が Claude Code の高速モードを使った分は、利用クレジットから引かれるようになった。 ※対象のプランの細かい範囲は記載がない。 | [公式](https://code.claude.com/docs/en/changelog) |
| 2026-12-10 | Claude Duet | 仕様 | Claude Duet の研究プレビューを終え、順番待ちをなくした。150 を超える国で、Pro、Max、Ultra、Team のプランから使える。iOS、Android、Mac、Web に対応する。EEA、英国、スイスはまだ対象外。 | [公式](https://claude.com/resources/articles/claude-duet-waitlist-lifted) |
| 2026-11-26 | Claude Duet | 仕様 | Claude Duet の研究プレビューが、日本、インド、ブラジル、インドネシアに広がった。順番待ちに登録していた Pro、Max、Ultra の利用者に招待が届き始めた。 ※公式のページには国の名前がなく、ITmedia の記事による。 | [報道](https://www.itmedia.co.jp/aiplus/article/2611/26/2000003483/) |
| 2026-11-24 | Claude（Install as app） | 機能 | アーティファクトを Mac と Windows のアプリとして入れられる Install as app を、すべてのプランにベータで出し始めた。 | [公式](https://claude.com/resources/articles/install-as-app) |
| 2026-11-24 | Claude、Claude Code（MCP） | 機能 | MCP の Tasks と Elicitation を、Pro、Max、Ultra に正式に提供した。スキルを MCP で配る Skills over MCP は公開ベータで始めた。 | [公式](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) |
| 2026-11-09 | Claude（Fable 5.2） | モデル | Claude Fable 5.2 を公開した。同じ土台の Claude Mythos 5.2 は、審査を通った組織だけが使える。Pro と標準の Team では、Fable は週の利用の上限の半分まで使える。 ※無料のプランで使えるかは、ページに書かれていない。 | [公式](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| 2026-11-05 | Claude（Personal Finance） | 機能 | つないだ銀行やカードの口座をもとに、自分のお金について Claude に聞ける Personal Finance のベータを、米国の Pro、Max、Ultra で始めた。読み取りだけで、送金や運用はできない。 | [公式](https://claude.com/blog/introducing-personal-finance-in-claude) |
| 2026-10-30 | Claude | 改名・統合 | 個人向けの月額 200 ドルのプラン Max 20x の名前が Ultra に変わった。料金は変わらず、契約中の人は自動で移った。月額 100 ドルのプランは Max の名前で続く。 ※金額は発表の時点のドル建て。 | [公式](https://claude.com/changelog/ultra-plan) |
| 2026-10-21 | Claude Duet | 機能 | 自分から動くエージェントのアプリ Claude Duet を、研究プレビューとして始めた。気にかけるべきことを知らせ、頼まれた作業を進め、代わりに何かをする前には確認を取る。利用の上限は Claude と共有する。 ※このページは 2026-12-10 に冒頭が更新されている。 | [公式](https://claude.com/resources/articles/claude-duet) |
| 2026-10-15 | Claude（Haiku 4.5） | 提供の終了 | Haiku 4.5 をモデルの選択から外し、選んでいた人を Haiku 5.5 に切り替えると案内した。対象は Free、Pro、Max。Claude Code、Team、Enterprise は変えない。（適用は 2026-10-29） | [公式](https://support.claude.com/en/articles/17444146-claude-haiku-4-5-is-leaving-the-model-selector) |
| 2026-10-08 | Claude Design | 提供の終了 | Claude Design を Claude の中に移し、単体の claude.ai/design は 2026-12-14 まで使えると案内した。Docs、Slides、Design は、無料を含むすべてのプランでベータを終えた。（適用は 2026-12-14） | [公式](https://claude.com/changelog/docs-slides-design-out-of-beta) |
| 2026-09-22 | Claude | モデル | モデルの Claude Opus 5.5 を公開した。Pro、Max、Team の 5 時間ごとの利用の上限も引き上げた。 | [公式](https://www.anthropic.com/claude-opus-5-5) |
| 2026-09-16 | Claude | 機能 | チャットと Cowork（作業を任せる機能）を 1 つにまとめた。文書とスライドを作る機能（ベータ）も加わり、有料の個人向けのプランから順に提供を始めた。 | [公式](https://claude.com/resources/articles/cowork-is-now-claude) |
| 2026-07-24 | Claude | モデル | モデルの Claude Opus 5 を公開した。Max の標準のモデルになり、Pro でも使える。 | [公式](https://www.anthropic.com/news/claude-opus-5) |
| 2026-06-30 | Claude | モデル | モデルの Claude Sonnet 5 を公開した。無料プランと Pro の標準のモデルになった。 | [公式](https://www.anthropic.com/news/claude-sonnet-5) |
| 2026-06-09 | Claude | モデル | モデルの Claude Fable 5 を公開した。Pro、Max、Team では、6 月 22 日まで追加の料金なしで使え、そのあとは利用クレジットが要ると案内した。 ※6 月 12 日に提供を止め、7 月 1 日に再開した。利用クレジットへの切り替えが実際にどうなったかは未確認。 | [公式](https://www.anthropic.com/news/claude-fable-5-mythos-5) |
| 2026-05-28 | Claude Code | モデル | モデルの Claude Opus 4.8 を公開した。Claude Code では、Max と Team Premium などの標準のモデルになった。 | [公式](https://platform.claude.com/docs/en/release-notes/overview) |
| 2026-04-16 | Claude Code | モデル | モデルの Claude Opus 4.7 を公開した。Claude Code では、Max と Team Premium の標準のモデルになった。 | [公式](https://code.claude.com/docs/en/whats-new) |
| 2026-02-17 | Claude | モデル | モデルの Claude Sonnet 4.6 を公開した。無料プランと Pro の標準のモデルになり、無料プランでもファイルの作成、コネクタ、スキルが使えるようになった。 | [公式](https://www.anthropic.com/news/claude-sonnet-4-6) |
| 2026-02-05 | Claude | モデル | モデルの Claude Opus 4.6 を公開した。Claude Code には、複数のエージェントで作業を進める機能（研究プレビュー）が加わった。 | [公式](https://www.anthropic.com/news/claude-opus-4-6) |

<a id="google"></a>

### Google

- **[Gemini](https://gemini.google/)**（汎用の対話）: Google の対話 AI。Google のサービスと連携する。

- 課金の型: 個人は Google AI Plus・Pro・Ultra の月額。法人は Google Workspace のプランに含まれる。 [公式の料金ページ](https://gemini.google/jp/subscriptions/?hl=ja-JP)
- 追う範囲: Gemini のアプリのモデル、機能、プラン、提供の終了。Gemini の名前が付く関連の製品（Gemini Notebook、開発者向けの道具）は、改名と終了だけ載せる。
- 確かめた日と範囲: 2026-12-11、日本向けのプランのページ

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12-08 | Gemini（Nano Banana 3） | モデル | 画像を作って編集するモデル Nano Banana 3 を公開した。無料の利用者を含め、Gemini アプリで使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) |
| 2026-12-02 | Gemini（Gemini 4 Live） | モデル | リアルタイムの音声のモデル Gemini 4 Live を公開した。Gemini アプリでは、すべての利用者に出す。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) |
| 2026-11-19 | Gemini（Mac の操作） | 機能 | Mac 向けの Gemini アプリが、Mac を代わりに操作する computer use に対応した。米国の英語版から、Google AI Plus、Pro、Ultra の 18 歳以上の利用者に出す。 | [公式](https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/) |
| 2026-11-18 | Gemini（Gemini 4 Neon） | モデル | モデル Gemini 4 Neon を公開した。Gemini アプリでは、Google AI Pro と Ultra の契約者が選んで使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) |
| 2026-11-17 | Gemini | モデル | 新しいモデル Gemini 4 Hydrogen で動く Gemini Task を、日本を含む 6 か国で無料で提供した。 ※買い物や電話の代行などの機能は、主に米国と英語が対象。 | [公式](https://gemini.google/release-notes/) |
| 2026-11-13 | Gemini（Google Wallet） | 機能 | Gemini に Google Wallet をつなぎ、支出のグラフや定期の支払いの確認ができるようにした。米国の Gemini アプリの利用者が対象。 | [公式](https://blog.google/innovation-and-ai/products/gemini-app/google-wallet-gemini-app/) |
| 2026-11-12 | Gemini（Gemini 4 Hydrogen） | モデル | 速さを重んじたふだん使いのモデル Gemini 4 Hydrogen を公開した。Gemini アプリでは、無料の利用者も使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| 2026-11-10 | Gemini（Gemini 4 Carbon） | モデル | 最上位のモデル Gemini 4 Carbon を一般に公開した。Gemini アプリでは、Google AI Ultra の契約者に順に出す。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| 2026-10-29 | Gemini（ファイルの編集） | 機能 | チャットの中で、文書、PDF、スライド、表計算などを作り、その場で直接編集できるようにした。すべての利用者が対象。PDF 以外の編集は Web だけ。 | [公式](https://blog.google/innovation-and-ai/products/gemini-app/edit-files-directly/) |
| 2026-10-20 | Gemini（小規模事業者向け） | 機能 | Gemini アプリに、小規模の事業者向けのページを加えた。ブランドに合う画像づくり、表やレシートからの財務のグラフづくり、Shopify などとの連携ができる。すべての利用者に順に出す。 | [公式](https://blog.google/innovation-and-ai/products/gemini-app/new-tools-small-business-owners) |
| 2026-10-13 | Gemini | モデル | Gemini 4 Argon を、Google AI Pro と Ultra の契約者向けに提供した。 | [公式](https://gemini.google/release-notes/) |
| 2026-09-30 | Gemini | 機能 | チャットの「スキル」の提供を世界で順に始めた。これまでの Gems はスキルに置き換わる予定で、廃止のときに自動で移される。 ※Gems を廃止する日は未確認。 | [公式](https://gemini.google/release-notes/) |
| 2026-09-10 | Gemini | 機能 | Windows 向けの Gemini のデスクトップアプリを公開した。 | [公式](https://gemini.google/release-notes/) |
| 2026-07 | Gemini Notebook | 改名・統合 | NotebookLM が Gemini Notebook に改名した。 | [公式](https://notebook.google/) |
| 2026-07-21 | Gemini | モデル | Gemini 3.6 Flash を、すべての利用者がモデルの選択から使えるようにした。 | [公式](https://gemini.google/release-notes/) |
| 2026-06-18 | Gemini CLI | 提供の終了 | Gemini CLI の個人向けの提供が終了し、Antigravity CLI に移行した。企業向けは続く。 | [公式](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) |
| 2026-05-19 | Gemini | 料金 | 月額 100 ドルの Google AI Ultra のプランを新しく作った。最上位の Ultra は月額 250 ドルから 200 ドルに下がった。 ※金額は米国での発表のもの。200 ドルへの値下げが適用された日は未確認。 | [公式](https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions/) |
| 2026-05-19 | Gemini | モデル | Gemini 3.5 Flash をすべての利用者に公開した。動画の生成と編集ができる Gemini Omni を、有料の契約者向けに公開した。 | [公式](https://gemini.google/release-notes/) |
| 2026-04-15 | Gemini | 機能 | Mac 向けの Gemini のデスクトップアプリを無料で公開した。 | [公式](https://gemini.google/release-notes/) |
| 2026-03-26 | Gemini | 機能 | ほかの AI アプリからメモリとチャットの履歴を取り込む道具を足し、「過去のチャット」を「メモリ」に改名した。 ※提供は数週間かけて順に行う。 | [公式](https://gemini.google/release-notes/) |
| 2026-02-19 | Gemini | モデル | Gemini 3.1 Pro の提供を世界で順に始め、Google AI Pro と Ultra の利用の上限を上げた。 | [公式](https://gemini.google/release-notes/) |
| 2026-02-12 | Gemini | モデル | Gemini 3 Deep Think を大きく強化し、Google AI Ultra の契約者向けに提供した。 | [公式](https://gemini.google/release-notes/) |

<a id="microsoft"></a>

### Microsoft

- **[Microsoft Copilot](https://www.microsoft.com/ja-jp/microsoft-365-copilot/pricing/individuals)**（汎用の対話）: Microsoft の個人向け AI アシスタント。Office のアプリにも入る。

- 課金の型: 無料で使える。Office のアプリとの連携は Microsoft 365 の個人向けの契約に含まれ、AI の使用量に上限がある。法人向けは別の製品（Microsoft 365 Copilot）。 [公式の料金ページ](https://www.microsoft.com/ja-jp/microsoft-365-copilot/pricing/individuals)
- 追う範囲: 個人向けの Microsoft Copilot の機能、プラン、名前の変更。法人向けの Microsoft 365 Copilot は、個人向けに関わる変更だけ載せる。
- 確かめた日と範囲: 2026-12-11、日本語の個人向けの料金ページ
- 注意: 個人向けと法人向けでアプリの名前が同じ（Microsoft Copilot）になった。Microsoft の資料どうしで、法人向けの名前の書き方がそろっていない。

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12-01 | Microsoft Copilot | 仕様 | 米国とカナダの Microsoft 365 Premium と Pro で、Copilot の Cowork と Code に週ごとの利用の上限が付いた。Personal と Family では、この 2 つは使えない。 ※プランごとの違いは公式のページで確認。12 月 1 日からという日付は報道による。日本での扱いは未確認。 | [報道](https://support.microsoft.com/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions) |
| 2026-09-25 | Microsoft Copilot | 機能 | 新しい Copilot のアプリを発表した。チャットをまとめる Home、文章でアプリや自動化を作る Code、先回りして動く Autopilot が加わった。Code は、年内に個人向けの Microsoft 365 Premium と Pro にもプレビューとして提供する予定とされた。 ※発表は主に法人向けで、提供は一部の利用者から始まる。 | [公式](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/) |
| 2026-08 | Microsoft Copilot | 改名・統合 | Microsoft 365 のアプリの名前が「Microsoft Copilot」に変わった。個人のアカウントと仕事用のアカウントを、1 つのアプリで切り替えて使う形になった。 ※新しい名前は公式のサポートのページで確認。改名の時期は公式のページに記載がなく、8 月中旬から順に切り替わったという第三者の記事による。 | [報道](https://support.microsoft.com/article/22eac811-08d6-4df3-92dd-77f193e354a5) |

<a id="xai"></a>

### xAI（現 SpaceX Super Intelligence）

- **[Grok](https://grok.com/)**（汎用の対話）: xAI の対話 AI。X と連携し、画像と動画の生成もできる。
- **[Grok Build（旧 Cursor）](https://cursor.com/)**（コーディング）: AI コーディング用のエディタとエージェント。

- 課金の型: 個人は Plus・Premium・Super・Ultra の月額。1 つの契約に Grok、Grok Build、X の特典が入る。動画の生成は Premium 以上。Grok Build で他社のモデルを使う分は別料金。チーム向けと Enterprise がある。 [公式の料金ページ](https://grok.com/pricing)
- 追う範囲: Grok と Grok Build のモデル、機能、プラン、提供の終了。
- 確かめた日と範囲: 2026-12-11、料金ページ（英語、ドル建て）、cursor.com の掲示、発表の一覧のページ
- 注意: 料金ページは、自動の取得では開けず、ブラウザで開いて確かめた。発表のページ（x.ai）は spacexsi.com に転送され、運営の名義は SpaceX Super Intelligence になっている。名義が変わった日は未確認。

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-11-30 | Grok Build | 改名・統合 | Cursor が Grok Build に改名した。料金は Grok の契約に統合された。 ※改名は cursor.com の掲示で確認。日付は第三者の記事による。 | [公式](https://cursor.com/) |
| 2026-09-21 | Grok | モデル | モデルの Grok 4.7 が発表された。 ※日付と題名は発表の一覧のページで確認。 | [公式](https://spacexsi.com/news/grok-4-7) |
| 2026-08-14 | Grok Build | その他 | Cursor が SpaceX の傘下に入った。 | [公式](https://cursor.com/) |
| 2026-08-12 | Grok | モデル | モデルの Grok 4.6 が発表された。 ※日付と題名は発表の一覧のページで確認。 | [公式](https://spacexsi.com/news/grok-4-6) |
| 2026-07-16 | Grok | モデル | モデルの Grok 4.5 が発表された。 ※日付と題名は発表の一覧のページで確認。 | [公式](https://spacexsi.com/news/grok-4-5) |
| 2026-02-02 | Grok | その他 | xAI が SpaceX に加わった。 ※日付と題名は発表の一覧のページで確認。 | [公式](https://spacexsi.com/news/xai-joins-spacex) |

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

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-09-08 | DaVinci Resolve Studio | 機能 | DaVinci Resolve 21.1 が公開された。Claude や Codex などの AI アシスタントとつないで、会話でプロジェクトの分析、素材の整理、設定の調整、書き出しを頼めるようになった。 ※Studio 限定かどうかは、発表の文には記載がない。 | [公式](https://www.blackmagicdesign.com/media/partial/release/20260908-03) |
| 2026-06-02 | DaVinci Resolve Studio | 機能 | DaVinci Resolve 21 の正式版が公開された。21 で開いたプロジェクトは、前の版（20.3.2）では開けなくなる。 ※公式の発表のページは見つかっておらず、日付は報道による。 | [報道](https://www.newsshooter.com/2026/06/02/davinci-resolve-21-final-release/) |
| 2026-04-13 | DaVinci Resolve Studio | 機能 | DaVinci Resolve 21 を発表し、公開ベータを始めた。AI の機能として、素材を探す IntelliSearch、ピントを変える CineFocus、音声を作る Speech Generator などが加わった。 ※どの機能が Studio 限定かは、発表の文には記載がない。 | [公式](https://www.blackmagicdesign.com/media/partial/release/20260414-01) |

## 仕組み・考え方の動き

分類ごとの記録です。題材に付く記録は、下の「題材ごとの詳しい内容」にも出ます。サービスの更新のうち、仕組みや考え方にも当たるものは、ここにも出ます。

<a id="category-standard"></a>

### 規格・共通の決まり

AI どうし、AI と道具をつなぐ決まりと、その採用。

| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-11-24 | Google（Workspace） | [MCP](#mcp) | 採用 | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントからの利用は、MCP サーバーを通す形に寄せる。（適用は 2027-02-01） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2026-10-27 | Apple | [MCP](#mcp) | 採用 | Keynote、Pages、Numbers が MCP に対応すると発表した。外部の AI エージェントが、アプリの中身を読み、編集できるようになる。（適用は 2026-11） | [公式](https://www.apple.com/newsroom/2026/10/apple-creator-studio-adds-powerful-new-ai-features-and-even-more-creative-tools/) |
| 2026-09-02 | Microsoft | [エージェントのスキル](#agent-skills) | 採用 | Copilot Studio の公式ブログで、GitHub Copilot を土台にしたエージェントのスキルを紹介した。 ※ページの日付の表示は「September 2」だけで、年は画像の場所からの判断。 | [公式](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/new-and-improved-github-copilot-harness-agent-skills-and-richer-context/) |
| 2026-07-28 | MCP の運営 | [MCP](#mcp) | 仕様 | 仕様 2026-07-28 を公開した。接続のはじめの手順とセッションをなくし、状態を持たない形にした。Roots、Sampling、Logging は非推奨にした。 | [公式](https://blog.modelcontextprotocol.io/posts/2026-07-28/) |
| 2025-12-18 | Anthropic | [エージェントのスキル](#agent-skills) | 仕様 | Agent Skills を、ほかの AI 製品でも使えるオープンな標準として公開した。 | [公式](https://claude.com/blog/organization-skills-and-directory) |
| 2025-12-11 | Google | [MCP](#mcp) | 採用 | Google と Google Cloud のサービスについて、MCP の公式対応を発表した。最初は Maps、BigQuery などを対象にした。 | [公式](https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services) |
| 2025-11-25 | MCP の運営 | [MCP](#mcp) | 仕様 | 仕様 2025-11-25 を公開した。試験的な機能として、時間のかかる作業を扱う tasks などを加えた。 ※公開日は版の名前による。 | [公式](https://modelcontextprotocol.io/specification/2025-11-25/changelog) |
| 2025-10-16 | Anthropic | [エージェントのスキル](#agent-skills) | 仕様 | Agent Skills を発表した。指示、スクリプト、資料をまとめたフォルダを、必要なときだけ Claude が読み込む。Claude のアプリ、API、Claude Code で使えるようにした。 | [公式](https://claude.com/blog/skills) |
| 2025-05-29 | Microsoft | [MCP](#mcp) | 採用 | Copilot Studio で、MCP との連携が一般提供になった。 | [公式](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio) |
| 2025-05-21 | OpenAI | [MCP](#mcp) | 採用 | 開発者向けの Responses API が、遠隔の MCP サーバーに対応した。MCP の運営委員会にも加わった。 | [公式](https://openai.com/index/new-tools-and-features-in-the-responses-api/) |
| 2024-11-25 | Anthropic | [MCP](#mcp) | 仕様 | MCP の仕様と開発キットを、だれでも使える形で公開した。Claude のデスクトップアプリが、手元の MCP サーバーに対応した。 | [公式](https://www.anthropic.com/news/model-context-protocol) |

<a id="category-regulation"></a>

### 規制・法律

法律、当局の手引き、裁判所の判断。

記録は、まだありません。

<a id="category-safety"></a>

### 安全

公的な機関や各社の、安全の枠組みや方針。

記録は、まだありません。

<a id="category-industry"></a>

### 業界の取り決め

団体の設立、標準の寄贈、会社どうしの合意。

| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-10-22 | Anthropic | [エージェントのスキル](#agent-skills) | 設立・合意 | Agent Skills の標準を、名前や公式サイトとあわせて Agentic AI Foundation（AAIF）へ寄贈した。70 を超えるエージェント製品が対応していると述べた。 ※対応の数は Anthropic の発表による。 | [公式](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) |
| 2025-12-09 | Linux Foundation | [MCP](#mcp) | 設立・合意 | Agentic AI Foundation（AAIF）の設立を発表した。Anthropic が寄贈した MCP、Block の goose、OpenAI の AGENTS.md が最初のプロジェクトになった。 | [公式](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) |

<a id="category-llm"></a>

### LLM の技術と考え方

モデルの作り方、動き方、性質についての新しい考え方。

記録は、まだありません。

<a id="category-practice"></a>

### 使い方の考え方

LLM をどう使い、どう組み込むかの言葉や進め方。

| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-09-02 | Microsoft | [コンテキストエンジニアリング](#context-engineering) | 採用 | Azure のブログで、コンテキストエンジニアリングを、エージェントが何を知り、何を使い、何を覚えるかを管理することと説明し、費用との関係を論じた。 | [公式](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/) |
| 2025-12-04 | Google | [コンテキストエンジニアリング](#context-engineering) | 採用 | 開発者向けのブログで、コンテキストエンジニアリングを「新しい分野」と呼び、文脈を独立した仕組みとして設計する考え方を示した。 | [公式](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) |
| 2025-09-29 | Anthropic | [コンテキストエンジニアリング](#context-engineering) | 仕様 | 技術ブログで、コンテキストエンジニアリングをプロンプトエンジニアリングの次の段階として解説した。AI に渡す情報を絞って整える方法を示した。 | [公式](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 2025-06 | Tobi Lütke、Andrej Karpathy | [コンテキストエンジニアリング](#context-engineering) | その他 | 「プロンプトエンジニアリング」より「コンテキストエンジニアリング」という言い方がよいと発信し、言葉が広まった。 ※2 人の元の投稿は確かめておらず、Simon Willison の 2025-06-27 の記事による。 | [報道](https://simonwillison.net/2025/jun/27/context-engineering/) |

## 題材ごとの詳しい内容

<a id="mcp"></a>

### MCP（Model Context Protocol）

AI のアプリと、外部の道具やデータをつなぐための共通の規格です。道具やデータを出す側が一度この規格に対応すれば、対応している AI アプリのどれからも同じ形でつなげることを目指しています。

- 分類: [規格・共通の決まり](#category-standard)
- 今の状況: 2024 年 11 月に Anthropic が公開し、2025 年 12 月に Linux Foundation の Agentic AI Foundation（AAIF）へ寄贈されました。今の版は 2026-07-28 です。
- 公式の資料: [仕様](https://modelcontextprotocol.io/specification/latest)、[版の一覧](https://modelcontextprotocol.io/specification/versioning)、[2026-07-28 版の発表](https://blog.modelcontextprotocol.io/posts/2026-07-28/)、[AAIF への寄贈の発表（Anthropic）](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation)
- 確かめた日と範囲: 2026-12-11、規格の公式サイトと、各社の公式の発表・文書
- 注意: 「採用」は、その会社の製品のどれかが対応していることを指す。すべての製品が対応しているとは限らない。

| 主要 AI | 状況 | 補足 |
|---|---|---|
| OpenAI | 採用 | ChatGPT は開発者モードで対応。開発者向けの API も 2025-05-21 に対応した。ChatGPT と Codex が対応を始めた日は未確認。 [出どころ](https://developers.openai.com/api/docs/guides/developer-mode) |
| Anthropic | 採用 | 規格を作った会社。2024-11-25 から Claude のデスクトップアプリが対応している。 [出どころ](https://www.anthropic.com/news/model-context-protocol) |
| Google | 採用 | 2025-12-11 に Google のサービスの公式対応を発表した。Gemini アプリ本体が対応を始めた日は未確認。 [出どころ](https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services) |
| Microsoft | 採用 | Copilot Studio で 2025-05-29 に一般提供になった。Microsoft 365 Copilot 本体は未確認。 [出どころ](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio) |
| xAI（現 SpaceX Super Intelligence） | 採用 | 開発者向けの API と Grok Build が対応している。始めた日と、Grok のチャット画面の対応は未確認。 [出どころ](https://docs.grok.com/developers/tools/remote-mcp) |

| 日付 | だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-11-24 | Google（Workspace） | 採用 | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントからの利用は、MCP サーバーを通す形に寄せる。（適用は 2027-02-01） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2026-10-27 | Apple | 採用 | Keynote、Pages、Numbers が MCP に対応すると発表した。外部の AI エージェントが、アプリの中身を読み、編集できるようになる。（適用は 2026-11） | [公式](https://www.apple.com/newsroom/2026/10/apple-creator-studio-adds-powerful-new-ai-features-and-even-more-creative-tools/) |
| 2026-07-28 | MCP の運営 | 仕様 | 仕様 2026-07-28 を公開した。接続のはじめの手順とセッションをなくし、状態を持たない形にした。Roots、Sampling、Logging は非推奨にした。 | [公式](https://blog.modelcontextprotocol.io/posts/2026-07-28/) |
| 2025-12-11 | Google | 採用 | Google と Google Cloud のサービスについて、MCP の公式対応を発表した。最初は Maps、BigQuery などを対象にした。 | [公式](https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services) |
| 2025-12-09 | Linux Foundation | 設立・合意 | Agentic AI Foundation（AAIF）の設立を発表した。Anthropic が寄贈した MCP、Block の goose、OpenAI の AGENTS.md が最初のプロジェクトになった。 | [公式](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) |
| 2025-11-25 | MCP の運営 | 仕様 | 仕様 2025-11-25 を公開した。試験的な機能として、時間のかかる作業を扱う tasks などを加えた。 ※公開日は版の名前による。 | [公式](https://modelcontextprotocol.io/specification/2025-11-25/changelog) |
| 2025-05-29 | Microsoft | 採用 | Copilot Studio で、MCP との連携が一般提供になった。 | [公式](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio) |
| 2025-05-21 | OpenAI | 採用 | 開発者向けの Responses API が、遠隔の MCP サーバーに対応した。MCP の運営委員会にも加わった。 | [公式](https://openai.com/index/new-tools-and-features-in-the-responses-api/) |
| 2024-11-25 | Anthropic | 仕様 | MCP の仕様と開発キットを、だれでも使える形で公開した。Claude のデスクトップアプリが、手元の MCP サーバーに対応した。 | [公式](https://www.anthropic.com/news/model-context-protocol) |

<a id="agent-skills"></a>

### エージェントのスキル（Agent Skills）

仕事の手順や知識をフォルダにまとめて、AI エージェントに持たせる仕組みです。フォルダの中心は SKILL.md というファイルで、名前、説明、手順を書きます。エージェントはふだん名前と説明だけを読み、仕事に合うときだけ本文を読み込みます。

- 分類: [規格・共通の決まり](#category-standard)
- 今の状況: Anthropic が 2025 年 10 月に発表し、同年 12 月にほかの製品でも使える標準として公開しました。2026 年 10 月に Linux Foundation の Agentic AI Foundation（AAIF）へ寄贈されました。仕様の版の番号は、まだ付いていません。
- 公式の資料: [公式サイト](https://agentskills.io)、[仕様](https://agentskills.io/specification.md)、[最初の発表（Anthropic）](https://claude.com/blog/skills)、[AAIF への寄贈の発表（Anthropic）](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)
- 確かめた日と範囲: 2026-12-11、標準の公式サイトと、各社の公式の発表・文書
- 注意: 「採用」は、その会社の製品のどれかが対応していることを指す。すべての製品が対応しているとは限らない。

| 主要 AI | 状況 | 補足 |
|---|---|---|
| OpenAI | 採用 | Codex が対応している。始めた日と、ChatGPT の対応は未確認。 [出どころ](https://learn.chatgpt.com/docs/build-skills) |
| Anthropic | 採用 | 仕組みを作った会社。2025-10-16 から Claude と Claude Code で使える。 [出どころ](https://claude.com/blog/skills) |
| Google | 採用 | Gemini CLI（今は Antigravity CLI に置き換わっている）の文書に、この標準に基づくとある。Gemini アプリ本体は未確認。 [出どころ](https://geminicli.com/docs/cli/skills/) |
| Microsoft | 採用 | VS Code と CLI の GitHub Copilot で使える。始めた日と、Microsoft 365 Copilot 本体は未確認。 [出どころ](https://code.visualstudio.com/docs/agent-customization/agent-skills) |
| xAI（現 SpaceX Super Intelligence） | 未確認 | Grok Build の文書に「Skills」の記載はあるが、この標準に沿っているかは公式の資料で確かめられていない。 [出どころ](https://docs.grok.com/build/overview) |

| 日付 | だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-10-22 | Anthropic | 設立・合意 | Agent Skills の標準を、名前や公式サイトとあわせて Agentic AI Foundation（AAIF）へ寄贈した。70 を超えるエージェント製品が対応していると述べた。 ※対応の数は Anthropic の発表による。 | [公式](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) |
| 2026-09-02 | Microsoft | 採用 | Copilot Studio の公式ブログで、GitHub Copilot を土台にしたエージェントのスキルを紹介した。 ※ページの日付の表示は「September 2」だけで、年は画像の場所からの判断。 | [公式](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/new-and-improved-github-copilot-harness-agent-skills-and-richer-context/) |
| 2025-12-18 | Anthropic | 仕様 | Agent Skills を、ほかの AI 製品でも使えるオープンな標準として公開した。 | [公式](https://claude.com/blog/organization-skills-and-directory) |
| 2025-10-16 | Anthropic | 仕様 | Agent Skills を発表した。指示、スクリプト、資料をまとめたフォルダを、必要なときだけ Claude が読み込む。Claude のアプリ、API、Claude Code で使えるようにした。 | [公式](https://claude.com/blog/skills) |

<a id="context-engineering"></a>

### コンテキストエンジニアリング

AI に渡す情報（指示、会話の履歴、道具の結果、記憶、参照する資料など）のうち、その場面で何を入れて何を外すかを設計する考え方です。指示の文章を工夫する「プロンプトエンジニアリング」より広く、AI が何度もやり取りしながら作業を進める場面で重要になります。規格ではなく、各社が使う共通の言い方です。

- 分類: [使い方の考え方](#category-practice)
- 今の状況: 2025 年 6 月ごろに広まった言葉です。2025 年 9 月以降、Anthropic、Google、OpenAI、Microsoft が公式の文書やブログで使っています。
- 公式の資料: [Anthropic の解説（2025-09-29）](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)、[Google の開発者向けブログ（2025-12-04）](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)、[OpenAI の Cookbook](https://developers.openai.com/cookbook/examples/agents_sdk/context_personalization)、[Microsoft の Azure のブログ（2026-09-02）](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/)
- 確かめた日と範囲: 2026-12-11、各社の公式のブログと開発者向けの文書
- 注意: 考え方の題材なので、「採用」は、公式の文書やブログでこの言葉を使っていることを指す。

| 主要 AI | 状況 | 補足 |
|---|---|---|
| OpenAI | 採用 | 開発者向けの Cookbook の題名に使っている。公開日は未確認。 [出どころ](https://developers.openai.com/cookbook/examples/agents_sdk/context_personalization) |
| Anthropic | 採用 | プロンプトエンジニアリングの次の段階として解説している。 [出どころ](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Google | 採用 | 開発者向けのブログで「新しい分野」と呼んでいる。 [出どころ](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) |
| Microsoft | 採用 | Azure のブログで、エージェントの費用との関係を論じている。 [出どころ](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/) |
| xAI（現 SpaceX Super Intelligence） | 未確認 | 公式の文書でこの言葉を使っている例は見つかっていない。 |

| 日付 | だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-09-02 | Microsoft | 採用 | Azure のブログで、コンテキストエンジニアリングを、エージェントが何を知り、何を使い、何を覚えるかを管理することと説明し、費用との関係を論じた。 | [公式](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/) |
| 2025-12-04 | Google | 採用 | 開発者向けのブログで、コンテキストエンジニアリングを「新しい分野」と呼び、文脈を独立した仕組みとして設計する考え方を示した。 | [公式](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) |
| 2025-09-29 | Anthropic | 仕様 | 技術ブログで、コンテキストエンジニアリングをプロンプトエンジニアリングの次の段階として解説した。AI に渡す情報を絞って整える方法を示した。 | [公式](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 2025-06 | Tobi Lütke、Andrej Karpathy | その他 | 「プロンプトエンジニアリング」より「コンテキストエンジニアリング」という言い方がよいと発信し、言葉が広まった。 ※2 人の元の投稿は確かめておらず、Simon Willison の 2025-06-27 の記事による。 | [報道](https://simonwillison.net/2025/jun/27/context-engineering/) |
