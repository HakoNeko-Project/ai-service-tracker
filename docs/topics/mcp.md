# MCP（Model Context Protocol）

[← 一覧に戻る](../../README.md)

AI のアプリと、外部の道具やデータをつなぐための共通の規格です。道具やデータを出す側が一度この規格に対応すれば、対応している AI アプリのどれからも同じ形でつなげることを目指しています。

- 分類: [規格・共通の決まり](../movements/standard.md)
- 今の状況: 2024 年 11 月に Anthropic が公開し、2025 年 12 月に Linux Foundation の Agentic AI Foundation（AAIF）へ寄贈されました。今の版は 2026-07-28 です。
- 公式の資料: [仕様](https://modelcontextprotocol.io/specification/latest)、[版の一覧](https://modelcontextprotocol.io/specification/versioning)、[2026-07-28 版の発表](https://blog.modelcontextprotocol.io/posts/2026-07-28/)、[AAIF への寄贈の発表（Anthropic）](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation)
- 確かめた日と範囲: 2026-12-11、規格の公式サイトと、各社の公式の発表・文書
- 注意: 「採用」は、その会社の製品のどれかが対応していることを指す。すべての製品が対応しているとは限らない。

## 主要 AI の採用の状況

| 主要 AI | 状況 | 補足 |
|---|---|---|
| OpenAI | 採用 | ChatGPT は開発者モードで対応。開発者向けの API も 2025-05-21 に対応した。ChatGPT と Codex が対応を始めた日は未確認。 [出どころ](https://developers.openai.com/api/docs/guides/developer-mode) |
| Anthropic | 採用 | 規格を作った会社。2024-11-25 から Claude のデスクトップアプリが対応している。 [出どころ](https://www.anthropic.com/news/model-context-protocol) |
| Google | 採用 | 2025-12-11 に Google のサービスの公式対応を発表した。Gemini アプリ本体が対応を始めた日は未確認。 [出どころ](https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services) |
| Microsoft | 採用 | Copilot Studio で 2025-05-29 に一般提供になった。Microsoft 365 Copilot 本体は未確認。 [出どころ](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio) |
| xAI（現 SpaceX Super Intelligence） | 採用 | 開発者向けの API と Grok Build が対応している。始めた日と、Grok のチャット画面の対応は未確認。 [出どころ](https://docs.grok.com/developers/tools/remote-mcp) |

## 出来事の記録

| 日付 | だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-11-24 | Google（Workspace） | 採用 | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントが Workspace のデータを使うときは、MCP サーバーか Workspace CLI を通す形にし、2027-02-01 から技術的に強制する。（適用は 2027-02-01） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2026-11-24 | Anthropic | 仕様 | MCP の SDK のダウンロードが月 7 億回を超えたとし、MCP サーバーがスキルを配る機能（公開ベータ）、長い処理を裏で走らせる Tasks と利用者に入力を求める Elicitation（一般提供）などを発表した。 ※ファイルのアップロードは「まもなく順次提供」とページにある。 | [公式](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) |
| 2026-11-10 | Adobe | 採用 | Photoshop、Illustrator、Premiere、After Effects を、利用者が選んだ他社の AI エージェントがローカルの MCP で操作できる連携を、Adobe MAX で予告（プレビュー）した。 ※公式では「まだ使えない」予告で、限定ベータ（private beta）は 2027 年の初めと書かれている。ニュースまとめの「試験公開した」とは異なる。具体的な日付はなし。 | [公式](https://news.adobe.com/news/2026/11/adobe-transforms-creative-cloud-tools) |
| 2026-10-27 | Apple | 採用 | Keynote、Pages、Numbers が MCP に対応すると発表した。外部の AI エージェントが、アプリの中身を読み、編集できるようになる。（適用は 2026-11） | [公式](https://www.apple.com/newsroom/2026/10/apple-creator-studio-adds-powerful-new-ai-features-and-even-more-creative-tools/) |
| 2026-07-28 | MCP の運営 | 仕様 | 仕様 2026-07-28 を公開した。接続のはじめの手順とセッションをなくし、状態を持たない形にした。Roots、Sampling、Logging は非推奨にした。 | [公式](https://blog.modelcontextprotocol.io/posts/2026-07-28/) |
| 2025-12-11 | Google | 採用 | Google と Google Cloud のサービスについて、MCP の公式対応を発表した。最初は Maps、BigQuery などを対象にした。 | [公式](https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services) |
| 2025-12-09 | Linux Foundation | 設立・合意 | Agentic AI Foundation（AAIF）の設立を発表した。Anthropic が寄贈した MCP、Block の goose、OpenAI の AGENTS.md が最初のプロジェクトになった。 | [公式](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) |
| 2025-11-25 | MCP の運営 | 仕様 | 仕様 2025-11-25 を公開した。試験的な機能として、時間のかかる作業を扱う tasks などを加えた。 ※公開日は版の名前による。 | [公式](https://modelcontextprotocol.io/specification/2025-11-25/changelog) |
| 2025-05-29 | Microsoft | 採用 | Copilot Studio で、MCP との連携が一般提供になった。 | [公式](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio) |
| 2025-05-21 | OpenAI | 採用 | 開発者向けの Responses API が、遠隔の MCP サーバーに対応した。MCP の運営委員会にも加わった。 | [公式](https://openai.com/index/new-tools-and-features-in-the-responses-api/) |
| 2024-11-25 | Anthropic | 仕様 | MCP の仕様と開発キットを、だれでも使える形で公開した。Claude のデスクトップアプリが、手元の MCP サーバーに対応した。 | [公式](https://www.anthropic.com/news/model-context-protocol) |
