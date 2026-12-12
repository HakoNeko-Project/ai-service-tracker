# 規格・共通の決まり

[← 一覧に戻る](../../README.md)

仕組み・考え方の動きの分類の 1 つです。AI どうし、AI と道具をつなぐ決まりと、その採用。

題材に付く記録は、題材のページにも出ます。サービスの更新のうち、仕組みや考え方にも当たるものは、ここにも出ます。

## 記録

| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-12-07 | OpenAI、Notion、Microsoft、NVIDIA | — | 設立・合意 | 利用者が指示、スキル、文書などの文脈を好きな AI エージェントに持ち出せるようにする共同書簡「Interoperable Context」を公開し、既存の標準（MCP、AGENTS.md、Agent Skills、Agent Plugins）への対応を広げ、ない部分は共同で作ると表明した。 ※ページの表記は「Last updated December 7, 2026」で、作業グループへの参加は join@interoperable-context.org へ連絡する形。4 社の合意としては industry にも当たる。 | [公式](https://interoperable-context.org) |
| 2026-11-26 | Obsidian | [エージェントのスキル](../topics/agent-skills.md) | 採用 | AI エージェント向けのコネクタとして、Obsidian の使い方とファイル形式を教える 7 つのスキルを、GitHub の obsidianmd/obsidian-skills で公開した。 ※公式のヘルプページと GitHub のリポジトリ（スキル 7 つ、MIT）は開いて内容を確かめたが、どちらにも発表の日付がない。リポジトリ自体は 2026-01-02 に作られている（GitHub API）。日付は ITmedia AI+ の記事（2026-11-26 09:35 JST）による。別の検索結果の要約には「11-25 に X で発表」とあるが、そのページは開いていない。 | [報道](https://obsidian.md/help/connectors) |
| 2026-11-24 | Google（Workspace） | [MCP](../topics/mcp.md) | 採用 | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントが Workspace のデータを使うときは、MCP サーバーか Workspace CLI を通す形にし、2027-02-01 から技術的に強制する。（適用は 2027-02-01） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2026-11-24 | Anthropic | [MCP](../topics/mcp.md) | 仕様 | MCP の SDK のダウンロードが月 7 億回を超えたとし、MCP サーバーがスキルを配る機能（公開ベータ）、長い処理を裏で走らせる Tasks と利用者に入力を求める Elicitation（一般提供）などを発表した。 ※ファイルのアップロードは「まもなく順次提供」とページにある。 | [公式](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) |
| 2026-11-13 | Sierra | — | 仕様 | 個人の AI エージェントが企業とやり取りする方法を定めた Personal Agent Protocol（Poppy）の 1.0 を公開し、Shopify が全加盟店で Poppy を有効にしたと発表した。 ※ページの記載では、Poppy は MCP、OpenAPI、UCP などの既存の標準を土台にしている。最初の設計パートナーは Meta、Genesys、Instinct、NiCE、Rocket、Shopify、Stripe、Walmart。ページに日本時間の記載はなく、日付は 2026-11-13。 | [公式](https://sierra.ai/blog/releasing-poppy) |
| 2026-11-10 | Adobe | [MCP](../topics/mcp.md) | 採用 | Photoshop、Illustrator、Premiere、After Effects を、利用者が選んだ他社の AI エージェントがローカルの MCP で操作できる連携を、Adobe MAX で予告（プレビュー）した。 ※公式では「まだ使えない」予告で、限定ベータ（private beta）は 2027 年の初めと書かれている。ニュースまとめの「試験公開した」とは異なる。具体的な日付はなし。 | [公式](https://news.adobe.com/news/2026/11/adobe-transforms-creative-cloud-tools) |
| 2026-10-30 | Anthropic | — | 採用 | AI の学習への利用の可否を robots.txt で伝える共通の指定に対応する方針を発表したと報じられた。 ※Anthropic 自身の発表のページは開けなかった。報道（2026-11-04）に、Google、Microsoft、Anthropic、OpenAI が対応の計画を発表したとある。同じ記事によると、IETF に出ている提案（Kevin Kelley 氏、Anthropic の社員）は個人の提案で、IETF の正式な位置づけはない。 | [報道](https://techpolicy.press/what-the-new-ai-training-optout-really-means) |
| 2026-10-30 | Microsoft | — | 採用 | AI の学習への利用についての共通の指定を robots.txt で使えるようにし、ページ単位の指定と、回答の根拠への利用（グラウンディング）の別の指定も加えると発表した。（適用は 2027-02-01） ※ページの記載では、2026-12-15 にグラウンディングの暫定指定が Bing Webmaster Tools で開き、2027-03-01 が公開の期限。 | [公式](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) |
| 2026-10-30 | OpenAI | — | 採用 | ウェブサイトが AI の学習への利用の可否を伝える robots.txt の共通の指定に対応すると発表した。 ※実施は「今後数か月以内」（ページの記載）。既存のクローラー向けの指定はそのまま続く。 | [公式](https://openai.com/index/helping-websites-express-ai-training-preferences) |
| 2026-10-30 | Google | — | 採用 | robots.txt で複数の AI 事業者にまとめて AI の学習への利用の可否を伝えられる共通の指定（ポリシートークン）に対応する方針を発表した。 ※対応の時期は 2027 年を目標とするとだけ書かれている（日の指定なし）。ページに Anthropic、OpenAI、Microsoft の名前はない。IETF の AIPREF 作業グループの作業に基づく。 | [公式](https://developers.google.com/search/blog/2026/10/ai-training-control) |
| 2026-10-27 | Apple | [MCP](../topics/mcp.md) | 採用 | Keynote、Pages、Numbers が MCP に対応すると発表した。外部の AI エージェントが、アプリの中身を読み、編集できるようになる。（適用は 2026-11） | [公式](https://www.apple.com/newsroom/2026/10/apple-creator-studio-adds-powerful-new-ai-features-and-even-more-creative-tools/) |
| 2026-09-02 | Microsoft | [エージェントのスキル](../topics/agent-skills.md) | 採用 | Copilot Studio の公式ブログで、GitHub Copilot を土台にしたエージェントのスキルを紹介した。 ※ページの日付の表示は「September 2」だけで、年は画像の場所からの判断。 | [公式](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/new-and-improved-github-copilot-harness-agent-skills-and-richer-context/) |
| 2026-07-28 | MCP の運営 | [MCP](../topics/mcp.md) | 仕様 | 仕様 2026-07-28 を公開した。接続のはじめの手順とセッションをなくし、状態を持たない形にした。Roots、Sampling、Logging は非推奨にした。 | [公式](https://blog.modelcontextprotocol.io/posts/2026-07-28/) |
| 2025-12-18 | Anthropic | [エージェントのスキル](../topics/agent-skills.md) | 仕様 | Agent Skills を、ほかの AI 製品でも使えるオープンな標準として公開した。 | [公式](https://claude.com/blog/organization-skills-and-directory) |
| 2025-12-11 | Google | [MCP](../topics/mcp.md) | 採用 | Google と Google Cloud のサービスについて、MCP の公式対応を発表した。最初は Maps、BigQuery などを対象にした。 | [公式](https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services) |
| 2025-11-25 | MCP の運営 | [MCP](../topics/mcp.md) | 仕様 | 仕様 2025-11-25 を公開した。試験的な機能として、時間のかかる作業を扱う tasks などを加えた。 ※公開日は版の名前による。 | [公式](https://modelcontextprotocol.io/specification/2025-11-25/changelog) |
| 2025-10-16 | Anthropic | [エージェントのスキル](../topics/agent-skills.md) | 仕様 | Agent Skills を発表した。指示、スクリプト、資料をまとめたフォルダを、必要なときだけ Claude が読み込む。Claude のアプリ、API、Claude Code で使えるようにした。 | [公式](https://claude.com/blog/skills) |
| 2025-05-29 | Microsoft | [MCP](../topics/mcp.md) | 採用 | Copilot Studio で、MCP との連携が一般提供になった。 | [公式](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio) |
| 2025-05-21 | OpenAI | [MCP](../topics/mcp.md) | 採用 | 開発者向けの Responses API が、遠隔の MCP サーバーに対応した。MCP の運営委員会にも加わった。 | [公式](https://openai.com/index/new-tools-and-features-in-the-responses-api/) |
| 2024-11-25 | Anthropic | [MCP](../topics/mcp.md) | 仕様 | MCP の仕様と開発キットを、だれでも使える形で公開した。Claude のデスクトップアプリが、手元の MCP サーバーに対応した。 | [公式](https://www.anthropic.com/news/model-context-protocol) |
