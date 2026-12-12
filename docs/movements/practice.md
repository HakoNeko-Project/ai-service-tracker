# 使い方の考え方

[← 一覧に戻る](../../README.md)

仕組み・考え方の動きの分類の 1 つです。LLM をどう使い、どう組み込むかの言葉や進め方。

題材に付く記録は、題材のページにも出ます。サービスの更新のうち、仕組みや考え方にも当たるものは、ここにも出ます。

## 記録

| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-12-06 | Meta FAIR | — | 研究・技術 | AI エージェントに言語モデルの学習の作業をさせる 29 課題のベンチマーク「Mini-Frontier-Lab」を GitHub で公開した（MIT ライセンス）。 ※リポジトリの作成は GitHub API で 2026-12-06T03:13:06Z（日本時間 12:13）、最後のコミットは同じ日。ページに日付の表示はない。 | [公式](https://github.com/facebookresearch/Mini-Frontier-Lab) |
| 2026-12-02 | Anthropic | — | 研究・技術 | ロジックのバグを LLM で見つける方法を比べる研究を公開し、エージェントによるコードの見直しや非公式な正しさの証明が、LLM によるファジングや記号実行より良い結果だったとした。 ※ページの要約では、ヒントなしの条件で、過去のバグ 21 件のうちコードの見直しが 11 件、正しさの証明が 8 件を見つけ、ファジングと記号実行は 0 件。ページ本文の細部は WebFetch の要約による。 | [公式](https://www.anthropic.com/research/finding-logic-bugs) |
| 2026-11-24 | Google DeepMind | — | 研究・技術 | やさしい質問にモデルが毎回一貫して答えられるかを測る試験「Humanity's First Exam」と、Kaggle のハッカソンを発表した。 ※ページの記載では、基本的な 20 の能力にわたる 544 の問題で、Kaggle の 3 週間の大会は 12-15 まで。 | [公式](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/) |
| 2026-11-24 | OpenClaw Foundation | — | 研究・技術 | 日常の作業を任せるエージェントの試験「ShellBench」を公開した。最上位の GPT-6 Astra は 1 回の試行の平均で 62.5% の課題に合格し、3 回とも合格したのは 48.8% だった。 ※ページの記載では、協力は Parsewave、Hugging Face、Red Hat、UC Berkeley。公式には「3 回に 1 回以上失敗」の言い回しはなく、同じ内容を数字で書いた。同名の論文が arXiv にあるが、本文は読めなかった（未確認）。 | [公式](https://openclaw.ai/blog/shellbench) |
| 2026-11-21 | OpenAI | — | 方針・手引き | GPT-6.2 Astra と GPT-6.2 Sol 向けに、文体、作業の進め方、あいまいな指示への対応などのプロンプトのひな形を開発者向けの文書に載せた。 ※公式の文書のページは開いて内容を確かめたが、日付がない。日付は The Decoder の記事（2026-11-21）による。別の検索結果では、モデルの提供開始は 11-17 とある（そのページは開いていない）。ニュースまとめの「システムプロンプトのひな形」は、公式では文体、作業の完了、あいまいさ、コードなどごとのひな形。 | [報道](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra) |
| 2026-11-02 | OpenAI | — | 研究・技術 | 保育所探し、行政手続き、食事の計画など日常の用事を AI がどれだけこなせるかを測る評価「LifeVal」を発表した。 ※ページの記載では、課題は米国などの時間利用調査と 3,995 人の調査から作った。 | [公式](https://openai.com/index/lifeval) |
| 2026-10-19 | OpenAI | — | 研究・技術 | OpenAI が、COBOL など資料の少ないプログラミング言語についての 2 つの評価（MultiLangBench と COBOL の移行の評価）を公開し、新しいモデルでの結果を示した。 | [公式](https://openai.com/index/low-resource-programming-languages/) |
| 2026-09-02 | Microsoft | [コンテキストエンジニアリング](../topics/context-engineering.md) | 採用 | Azure のブログで、コンテキストエンジニアリングを、エージェントが何を知り、何を使い、何を覚えるかを管理することと説明し、費用との関係を論じた。 | [公式](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/) |
| 2025-12-04 | Google | [コンテキストエンジニアリング](../topics/context-engineering.md) | 採用 | 開発者向けのブログで、コンテキストエンジニアリングを「新しい分野」と呼び、文脈を独立した仕組みとして設計する考え方を示した。 | [公式](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) |
| 2025-09-29 | Anthropic | [コンテキストエンジニアリング](../topics/context-engineering.md) | 仕様 | 技術ブログで、コンテキストエンジニアリングをプロンプトエンジニアリングの次の段階として解説した。AI に渡す情報を絞って整える方法を示した。 | [公式](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 2025-06 | Tobi Lütke、Andrej Karpathy | [コンテキストエンジニアリング](../topics/context-engineering.md) | その他 | 「プロンプトエンジニアリング」より「コンテキストエンジニアリング」という言い方がよいと発信し、言葉が広まった。 ※2 人の元の投稿は確かめておらず、Simon Willison の 2025-06-27 の記事による。 | [報道](https://simonwillison.net/2025/jun/27/context-engineering/) |
