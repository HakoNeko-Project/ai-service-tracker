# エージェントのスキル（Agent Skills）

[← 一覧に戻る](../../README.md)

仕事の手順や知識をフォルダにまとめて、AI エージェントに持たせる仕組みです。フォルダの中心は SKILL.md というファイルで、名前、説明、手順を書きます。エージェントはふだん名前と説明だけを読み、仕事に合うときだけ本文を読み込みます。

- 分類: [規格・共通の決まり](../movements/standard.md)
- 今の状況: Anthropic が 2025 年 10 月に発表し、同年 12 月にほかの製品でも使える標準として公開しました。2026 年 10 月に Linux Foundation の Agentic AI Foundation（AAIF）へ寄贈されました。仕様の版の番号は、まだ付いていません。
- 公式の資料: [公式サイト](https://agentskills.io)、[仕様](https://agentskills.io/specification.md)、[最初の発表（Anthropic）](https://claude.com/blog/skills)、[AAIF への寄贈の発表（Anthropic）](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)
- 確かめた日と範囲: 2026-12-11、標準の公式サイトと、各社の公式の発表・文書
- 注意: 「採用」は、その会社の製品のどれかが対応していることを指す。すべての製品が対応しているとは限らない。

## 主要 AI の採用の状況

| 主要 AI | 状況 | 補足 |
|---|---|---|
| OpenAI | 採用 | Codex が対応している。始めた日と、ChatGPT の対応は未確認。 [出どころ](https://learn.chatgpt.com/docs/build-skills) |
| Anthropic | 採用 | 仕組みを作った会社。2025-10-16 から Claude と Claude Code で使える。 [出どころ](https://claude.com/blog/skills) |
| Google | 採用 | Gemini CLI（今は Antigravity CLI に置き換わっている）の文書に、この標準に基づくとある。Gemini アプリ本体は未確認。 [出どころ](https://geminicli.com/docs/cli/skills/) |
| Microsoft | 採用 | VS Code と CLI の GitHub Copilot で使える。始めた日と、Microsoft 365 Copilot 本体は未確認。 [出どころ](https://code.visualstudio.com/docs/agent-customization/agent-skills) |
| xAI（現 SpaceX Super Intelligence） | 未確認 | Grok Build の文書に「Skills」の記載はあるが、この標準に沿っているかは公式の資料で確かめられていない。 [出どころ](https://docs.grok.com/build/overview) |

## 出来事の記録

| 日付 | だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-11-26 | Obsidian | 採用 | AI エージェント向けのコネクタとして、Obsidian の使い方とファイル形式を教える 7 つのスキルを、GitHub の obsidianmd/obsidian-skills で公開した。 ※公式のヘルプページと GitHub のリポジトリ（スキル 7 つ、MIT）は開いて内容を確かめたが、どちらにも発表の日付がない。リポジトリ自体は 2026-01-02 に作られている（GitHub API）。日付は ITmedia AI+ の記事（2026-11-26 09:35 JST）による。別の検索結果の要約には「11-25 に X で発表」とあるが、そのページは開いていない。 | [報道](https://obsidian.md/help/connectors) |
| 2026-10-22 | Anthropic | 設立・合意 | Agent Skills の標準を、名前や公式サイトとあわせて Agentic AI Foundation（AAIF）へ寄贈した。70 を超えるエージェント製品が対応していると述べた。 ※対応の数は Anthropic の発表による。 | [公式](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) |
| 2026-09-02 | Microsoft | 採用 | Copilot Studio の公式ブログで、GitHub Copilot を土台にしたエージェントのスキルを紹介した。 ※ページの日付の表示は「September 2」だけで、年は画像の場所からの判断。 | [公式](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/new-and-improved-github-copilot-harness-agent-skills-and-richer-context/) |
| 2025-12-18 | Anthropic | 仕様 | Agent Skills を、ほかの AI 製品でも使えるオープンな標準として公開した。 | [公式](https://claude.com/blog/organization-skills-and-directory) |
| 2025-10-16 | Anthropic | 仕様 | Agent Skills を発表した。指示、スクリプト、資料をまとめたフォルダを、必要なときだけ Claude が読み込む。Claude のアプリ、API、Claude Code で使えるようにした。 | [公式](https://claude.com/blog/skills) |
