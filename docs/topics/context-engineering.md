# コンテキストエンジニアリング

[← 一覧に戻る](../../README.md)

AI に渡す情報（指示、会話の履歴、道具の結果、記憶、参照する資料など）のうち、その場面で何を入れて何を外すかを設計する考え方です。指示の文章を工夫する「プロンプトエンジニアリング」より広く、AI が何度もやり取りしながら作業を進める場面で重要になります。規格ではなく、各社が使う共通の言い方です。

- 分類: [使い方の考え方](../movements/practice.md)
- 今の状況: 2025 年 6 月ごろに広まった言葉です。2025 年 9 月以降、Anthropic、Google、OpenAI、Microsoft が公式の文書やブログで使っています。
- 公式の資料: [Anthropic の解説（2025-09-29）](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)、[Google の開発者向けブログ（2025-12-04）](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)、[OpenAI の Cookbook](https://developers.openai.com/cookbook/examples/agents_sdk/context_personalization)、[Microsoft の Azure のブログ（2026-09-02）](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/)
- 確かめた日と範囲: 2026-12-11、各社の公式のブログと開発者向けの文書
- 注意: 考え方の題材なので、「採用」は、公式の文書やブログでこの言葉を使っていることを指す。

## 主要 AI の採用の状況

| 主要 AI | 状況 | 補足 |
|---|---|---|
| OpenAI | 採用 | 開発者向けの Cookbook の題名に使っている。公開日は未確認。 [出どころ](https://developers.openai.com/cookbook/examples/agents_sdk/context_personalization) |
| Anthropic | 採用 | プロンプトエンジニアリングの次の段階として解説している。 [出どころ](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Google | 採用 | 開発者向けのブログで「新しい分野」と呼んでいる。 [出どころ](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) |
| Microsoft | 採用 | Azure のブログで、エージェントの費用との関係を論じている。 [出どころ](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/) |
| xAI（現 SpaceX Super Intelligence） | 未確認 | 公式の文書でこの言葉を使っている例は見つかっていない。 |

## 出来事の記録

| 日付 | だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-09-02 | Microsoft | 採用 | Azure のブログで、コンテキストエンジニアリングを、エージェントが何を知り、何を使い、何を覚えるかを管理することと説明し、費用との関係を論じた。 | [公式](https://azure.microsoft.com/en-us/blog/the-economics-of-agent-optimization-context-engineering-for-enterprise-ai-agents/) |
| 2025-12-04 | Google | 採用 | 開発者向けのブログで、コンテキストエンジニアリングを「新しい分野」と呼び、文脈を独立した仕組みとして設計する考え方を示した。 | [公式](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) |
| 2025-09-29 | Anthropic | 仕様 | 技術ブログで、コンテキストエンジニアリングをプロンプトエンジニアリングの次の段階として解説した。AI に渡す情報を絞って整える方法を示した。 | [公式](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 2025-06 | Tobi Lütke、Andrej Karpathy | その他 | 「プロンプトエンジニアリング」より「コンテキストエンジニアリング」という言い方がよいと発信し、言葉が広まった。 ※2 人の元の投稿は確かめておらず、Simon Willison の 2025-06-27 の記事による。 | [報道](https://simonwillison.net/2025/jun/27/context-engineering/) |
