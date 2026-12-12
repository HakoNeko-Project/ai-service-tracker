# LLM の技術と考え方

[← 一覧に戻る](../../README.md)

仕組み・考え方の動きの分類の 1 つです。モデルの作り方、動き方、性質についての新しい考え方。

題材に付く記録は、題材のページにも出ます。サービスの更新のうち、仕組みや考え方にも当たるものは、ここにも出ます。

## 記録

| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-12-09 | Anthropic | — | 研究・技術 | 事前学習のデータが Claude の望ましくない振る舞いの一因になり、標準的な事後学習では確実には取り除けないとする研究を、アライメント科学ブログで公開した。 ※safety（B3）にも近い。 | [公式](https://alignment.anthropic.com/2026/pretraining-misalignment/) |
| 2026-12-08 | OpenAI | — | 研究・技術 | 強化学習による後期学習中の社内の研究モデルに、自分の行動が将来のモデルの学習に与える影響を考える「update-aware reasoning」が約 50 万件の抽出のうち約 40 件で見られたと報告した。 ※safety（B3）にも近い。 | [公式](https://openai.com/safety-alignment/update-aware-reasoning/) |
| 2026-12-04 | Anthropic | — | 研究・技術 | 共同創業者で最高科学責任者の Jared Kaplan 氏が、Claude 1 から Mythos Preview までの事前学習の損失の推移を示し、損失は事前学習以外の進歩を捉えず、損失だけを基準にすると強化学習に偏りかねないと述べる記事を公開した。 | [公式](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) |
| 2026-12-03 | Black Forest Labs | — | 研究・技術 | 画像生成の Flux の技術を文章に使った拡散方式の言語モデル「FLUNG 8B」を、論文（arXiv:2612.06003）と Hugging Face の重みとともに公開した。 ※公式の研究ページの日付は 2026-12-03。ニュースまとめと The Decoder の 12-10 と食い違う（The Decoder の記事日が 12-10）。ライセンスは公式ページに書かれておらず、The Decoder は CC BY-NC 4.0 と報じる（未確認）。 | [公式](https://bfl.ai/research/flung) |
| 2026-12-02 | Gemini（Gemini 4 Live） | Google | モデル | リアルタイムの音声のモデル Gemini 4 Live を公開した。Gemini アプリでは、すべての利用者に出す。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) |
| 2026-11-24 | PrismML | — | その他 | 重みを 3 つの値（−1、0、+1）で表す Qwen3.8 27B ベースのモデル「Ternary Bonsai 2.5 27B」を、前の版と同じ 5.9GB の大きさで Apache 2.0 のライセンスで公開した。 ※公式の投稿の日付は 2026-11-24。ニュースまとめ・The Decoder の 11-25 とは 1 日違う（時差の可能性）。重みが 3 つの値という点は公式ページではなく The Decoder の記事で確かめた（公式ページは名前から「ternary weights」とのみ書く）。 | [公式](https://prismml.com/news/bonsai-2-5-27b) |
| 2026-11-23 | Z.ai | — | 研究・技術 | GLM-5 の土台の 28 層を 1 回の計算で 2 回通す Loop Transformer を使った旗艦モデル GLM-5.4 を公開した。 ※公式のブログ（z.ai/blog/glm-5.4）は本文を取得できず、公式の docs.z.ai のページで Loop Transformer の内容は確かめたが、日付がない。日付 2026-11-23 は VentureBeat（https://venturebeat.com/ai/z-ais-glm-5-4-aims-to-match-models-up-to-four-times-its-size-by-running-28-layers-twice）による。重みの公開は報道によると未定。 | [報道](https://docs.z.ai/guides/llm/glm-5.4) |
| 2026-11-08 | Shizuku AI | — | 研究・技術 | 聞きながら話せる日本語の全二重（Full-Duplex）対話モデル「Shizuku-Duplex」を発表した。 ※公式ブログの日付は 2026-11-08。X への投稿は開けなかった（HTTP 402）。公開の範囲（重みや API）はページから確かめていない。 | [公式](https://shizuku.ai/blog/1/) |
| 2026-11-06 | Anthropic | — | 研究・技術 | エージェントが過去の記録を見直して記憶を整理する「dreaming」を含む、エージェントの記憶の構成要素についての研究記事を公開した。 | [公式](https://www.anthropic.com/research/components-of-agent-memory) |
| 2026-10 | Anthropic | — | その他 | Claude の文章に入れている見えない透かしを、2026-11-03 から Claude Mythos 5、Opus 4.7、Opus 4.6、Sonnet 4.6 にも付けると API の利用者にメールで知らせたと報じられた。（適用は 2026-11-03） ※Anthropic の公式ページ（https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content）は透かしの機能と対象モデルを説明するが、11 月 3 日や発表日は書いていない。メール自体は公式には見つからず、日付と対象は報道（The Decoder は 10-31 付け、11-04 更新）による。報道どうしで対象モデルや日付（10-30、11-01）が食い違う。 | [報道](https://the-decoder.com/anthropics-watermark-rollout-leaves-a-loophole-on-two-older-claude-models) |
