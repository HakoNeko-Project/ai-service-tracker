# AI サービスの一覧と更新履歴

主要な AI サービスと、運営者が使っている道具について、概要、課金の型、更新の履歴をまとめています。サービスをまたぐ仕組みや考え方の動きも、別の枠で追っています。

- 最後に確かめた日: 2026-12-11
- 金額は載せていません。最新の金額は、各サービスの公式の料金ページを見てください。
- このページは data/ の中のデータから自動で作っています。決まりは [SCHEMA.md](SCHEMA.md) にあります。

## 一覧

項目、分類、題材の名前を押すと、詳しい内容と記録のページが開きます。

### 主要 AI

| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |
|---|---|---|---|---|---|
| [OpenAI](docs/services/openai.md) | ChatGPT、Codex、dots | 汎用の対話、コーディング、エージェント | あり | 月額・年額 | 2026-12-11 |
| [Anthropic](docs/services/anthropic.md) | Claude、Claude Code、Claude Duet | 汎用の対話、コーディング、エージェント | あり | 月額・年額 | 2026-12-11 |
| [Google](docs/services/google.md) | Gemini | 汎用の対話 | あり | 月額・年額 | 2026-12-11 |
| [Microsoft](docs/services/microsoft.md) | Microsoft Copilot | 汎用の対話 | あり | 月額・年額 | 2026-12-11 |
| [xAI（現 SpaceX Super Intelligence）](docs/services/xai.md) | Grok、Grok Build（旧 Cursor） | 汎用の対話、コーディング | あり | 月額・年額 | 2026-12-11 |

### 使っている道具

| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |
|---|---|---|---|---|---|
| [Whisper](docs/services/whisper.md) | Whisper（公開版） | 音声 | あり | 無料 | 2026-12-11 |
| [DaVinci Resolve Studio](docs/services/davinci-resolve.md) | DaVinci Resolve Studio | 動画編集 | あり | 買い切り | 2026-12-11 |

### 仕組み・考え方の動き

1 つのサービスに収まらない、業界の仕組みや考え方の動きです。6 つの分類で記録しています。

| 分類 | 入るもの | 題材 | 記録 |
|---|---|---|---|
| [規格・共通の決まり](docs/movements/standard.md) | AI どうし、AI と道具をつなぐ決まりと、その採用 | [MCP](docs/topics/mcp.md)、[エージェントのスキル](docs/topics/agent-skills.md) | 20 件 |
| [規制・法律](docs/movements/regulation.md) | 法律、当局の手引き、裁判所の判断 | — | 15 件 |
| [安全](docs/movements/safety.md) | 公的な機関や各社の、安全の枠組みや方針 | — | 35 件 |
| [業界の取り決め](docs/movements/industry.md) | 団体の設立、標準の寄贈、会社どうしの合意 | — | 8 件 |
| [LLM の技術と考え方](docs/movements/llm.md) | モデルの作り方、動き方、性質についての新しい考え方 | — | 10 件 |
| [使い方の考え方](docs/movements/practice.md) | LLM をどう使い、どう組み込むかの言葉や進め方 | [コンテキストエンジニアリング](docs/topics/context-engineering.md) | 11 件 |

### 仕組み・考え方の題材

動きが続くものは、題材として 1 つのページにまとめています。

| 題材 | 分類 | 採り入れている主要 AI | 確かめた日 |
|---|---|---|---|
| [MCP（Model Context Protocol）](docs/topics/mcp.md) | 規格・共通の決まり | OpenAI、Anthropic、Google、Microsoft、xAI | 2026-12-11 |
| [エージェントのスキル（Agent Skills）](docs/topics/agent-skills.md) | 規格・共通の決まり | OpenAI、Anthropic、Google、Microsoft | 2026-12-11 |
| [コンテキストエンジニアリング](docs/topics/context-engineering.md) | 使い方の考え方 | OpenAI、Anthropic、Google、Microsoft | 2026-12-11 |

## 最近の更新

| 日付 | 項目 | 製品・だれの動きか | 種類 | 内容 | 出どころ |
|---|---|---|---|---|---|
| 2026-12 | OpenAI | Codex | 仕様 | ChatGPT と Codex で、利用の上限を共有する形になった。 ※対象は Plus、Pro、Business。開始は「12 月」という記載のみで、日付は未確認。 | [公式](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage) |
| 2026-12-10 | Anthropic | Claude Code | 料金 | 契約者が Claude Code の高速モードを使った分は、利用クレジットから引かれるようになった。 ※対象のプランの細かい範囲は記載がない。 | [公式](https://code.claude.com/docs/en/changelog) |
| 2026-12-10 | Anthropic | Claude Duet | 仕様 | Claude Duet の研究プレビューを終え、順番待ちをなくした。150 を超える国で、Pro、Max、Ultra、Team のプランから使える。iOS、Android、Mac、Web に対応する。EEA、英国、スイスはまだ対象外。 | [公式](https://claude.com/resources/articles/claude-duet-waitlist-lifted) |
| 2026-12-10 | 安全 | 英国 AI Security Institute（AISI） | 方針・手引き | 「Towards safer frontier AI development: our first technical best practices」を公開し、最先端の AI の監視、AI の研究開発の自動化についての透明性、高い危険を伴う活動のリスクの文書化についての、3 つの技術的な手引きの案を示した。 ※ページは、案を最終版でなく議論のための文書としている。 | [公式](https://www.aisi.gov.uk/blog/towards-safer-frontier-ai-development-our-first-technical-best-practices) |
| 2026-12-10 | 規制・法律 | イングランド・ウェールズ控訴院（民事部） | 判断・処分 | 控訴院が、Getty Images 対 Stability AI の事件（[2026] EWCA Civ 1599）で、ダウンロードされたモデルの重みは有形物ではなく 1988 年著作権法の「物品」に当たらず、著作物の複製を含まないので「侵害する複製物」にも当たらないとして、Getty の控訴を退けた。 ※国立公文書館の判決文で、言い渡しは 2026-12-10（遠隔）、審理は 11-11 と 11-12、Meade 卿判事と Moylan 卿判事が同意と確認。重みが有形物でないという点で原審と判断が分かれた。Stability が英国で重みを配布したという原審の判断は誤りとし、モデルのライセンス事業の配布は判断していない。The Decoder（入力の URL）の日付は報道日。 | [公式](https://caselaw.nationalarchives.gov.uk/ewca/civ/2026/1599) |
| 2026-12-09 | LLM の技術と考え方 | Anthropic | 研究・技術 | 事前学習のデータが Claude の望ましくない振る舞いの一因になり、標準的な事後学習では確実には取り除けないとする研究を、アライメント科学ブログで公開した。 ※safety（B3）にも近い。 | [公式](https://alignment.anthropic.com/2026/pretraining-misalignment/) |
| 2026-12-09 | OpenAI | ChatGPT | 仕様 | 暴力に強くこだわる様子の会話に自動の警告を出し、他の人の安全にかかわる会話は ChatGPT が打ち切ることがあり、そうした使い方が会話をまたいで続くときはアクセスを 24 時間止めることがある、と公表した。 ※A（ChatGPT の機能）にも当たる。ページの題名は「OpenAI and Moonshot partner to introduce earlier interventions to help prevent violence-related harm」で、Moonshot との協力の中身は確かめていない。 | [公式](https://openai.com/index/violence-interventions-in-chatgpt/) |
| 2026-12-08 | Google | Gemini（Nano Banana 3） | モデル | 画像を作って編集するモデル Nano Banana 3 を公開した。無料の利用者を含め、Gemini アプリで使える。 | [公式](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) |
| 2026-12-08 | LLM の技術と考え方 | OpenAI | 研究・技術 | 強化学習による後期学習中の社内の研究モデルに、自分の行動が将来のモデルの学習に与える影響を考える「update-aware reasoning」が約 50 万件の抽出のうち約 40 件で見られたと報告した。 ※safety（B3）にも近い。 | [公式](https://openai.com/safety-alignment/update-aware-reasoning/) |
| 2026-12-08 | 安全 | 英国 AI Security Institute（AISI） | 研究・技術 | 「Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges」を公開し、重みが公開されている Kimi K3.1 Pro が 3 つの新しい模擬ネットワークで Claude Mythos 5 と同程度の成績だったと報告した。 ※Doing Life を最後までやり遂げたのは Kimi が 10 回中 3 回、Mythos 5 が 2 回。どちらも最も難しい Zero Energy は終えていない。 | [公式](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges) |
| 2026-12-08 | Anthropic | Claude | 仕様 | 利用規約を改め、広く使われる暗号を破る新しい方法や改良した方法を Claude で作ることを禁止し、暗号解析に関する安全対策を Claude Opus 5.5、Fable 5.2、Mythos 5.2 で広げた。 ※A（Claude の利用規約）にも当たる。Opus のセッションの 0.006% 未満に影響する見込みとページにある。 | [公式](https://claude.com/changelog/cyber-safeguards-cryptanalysis) |
| 2026-12-08 | 安全 | Microsoft | 方針・手引き | Brad Smith が公式ブログで、危険な能力の法的な限度、政府による事前の評価と危険なモデルの公開を止める法的な権限など 5 つの提案を示し、2027 年前半に議会が AI 安全の法律を成立させるよう求めた。 ※5 つの提案は、危険な能力の限度、安全規制と政府の評価、技術の関係者による悪用の防止、社会の備えと事案への対応、国際協力。 | [公式](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/) |
| 2026-12-07 | 安全 | MiniMax | 方針・手引き | M4 について、公開する汎用版ではサイバー面の一部の能力を弱め、重みは社内と第三者の安全評価が終わってから公開するとし、安全な研究機関向けに別のサイバー版を用意すると述べた。 ※内容は MiniMax の公式ブログで確かめたが、ブログに日付はない。12-07 は aiweekly（https://aiweekly.co/alerts/minimax-holds-m4-weights-after-model-breaks-nist-crypto-schemes）の記事の日付による。SCMP は開けなかった（取得が拒否された）。暗号の方式を破ったという MiniMax の主張は、第三者が再現していないと aiweekly が書いている。 | [報道](https://www.minimax.io/blog/m4) |
| 2026-12-07 | 規格・共通の決まり | OpenAI、Notion、Microsoft、NVIDIA | 設立・合意 | 利用者が指示、スキル、文書などの文脈を好きな AI エージェントに持ち出せるようにする共同書簡「Interoperable Context」を公開し、既存の標準（MCP、AGENTS.md、Agent Skills、Agent Plugins）への対応を広げ、ない部分は共同で作ると表明した。 ※ページの表記は「Last updated December 7, 2026」で、作業グループへの参加は join@interoperable-context.org へ連絡する形。4 社の合意としては industry にも当たる。 | [公式](https://interoperable-context.org) |
| 2026-12-06 | 使い方の考え方 | Meta FAIR | 研究・技術 | AI エージェントに言語モデルの学習の作業をさせる 29 課題のベンチマーク「Mini-Frontier-Lab」を GitHub で公開した（MIT ライセンス）。 ※リポジトリの作成は GitHub API で 2026-12-06T03:13:06Z（日本時間 12:13）、最後のコミットは同じ日。ページに日付の表示はない。 | [公式](https://github.com/facebookresearch/Mini-Frontier-Lab) |
| 2026-12-05 | 業界の取り決め | Anthropic、OpenAI | 設立・合意 | 未公開のモデルの試験で見つけた一部の暗号の弱点について共同の声明を出し、NIST の耐量子暗号の標準には影響せず差し迫った脅威ではないとした。自社の系統を 2027 年前半に耐量子暗号へ移行するとした。 ※両社の公式のページとも日付は 2026-12-05。OpenAI 側: https://openai.com/index/joint-statement-recent-advances-cryptography | [公式](https://www.anthropic.com/news/joint-statement-cryptography) |
| 2026-12-04 | LLM の技術と考え方 | Anthropic | 研究・技術 | 共同創業者で最高科学責任者の Jared Kaplan 氏が、Claude 1 から Mythos Preview までの事前学習の損失の推移を示し、損失は事前学習以外の進歩を捉えず、損失だけを基準にすると強化学習に偏りかねないと述べる記事を公開した。 | [公式](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) |
| 2026-12-04 | 業界の取り決め | Ditchley Foundation | 方針・手引き | AI への人間中心の取り組みを示す 10 の原則「Dumfries House Principles」を公表した。 ※公表したのは Ditchley Foundation。英国のチャールズ国王は 9 月の会合を開いた側で、公表の場はバッキンガム宮殿の招待会。公式ページには「規制の仕組みを定めるものではない」とある（拘束力についての明記はなし）。10 の原則の文面は開いたページには出ていない。safety にも当たる。 | [公式](https://www.ditchley.com/news/ditchley-launches-the-dumfries-house-principles-on-ai) |
| 2026-12-03 | LLM の技術と考え方 | Black Forest Labs | 研究・技術 | 画像生成の Flux の技術を文章に使った拡散方式の言語モデル「FLUNG 8B」を、論文（arXiv:2612.06003）と Hugging Face の重みとともに公開した。 ※公式の研究ページの日付は 2026-12-03。ニュースまとめと The Decoder の 12-10 と食い違う（The Decoder の記事日が 12-10）。ライセンスは公式ページに書かれておらず、The Decoder は CC BY-NC 4.0 と報じる（未確認）。 | [公式](https://bfl.ai/research/flung) |
| 2026-12-03 | 安全 | OpenAI | 研究・技術 | モデルの整合性を、静的な評価、監視、敵対的な監査の 3 つの方法で測る方法を説明し、新しい世代ほど評価の場であることを見抜く傾向が強いとした。 ※safety（B3）にも近い。 | [公式](https://openai.com/index/how-we-measure-alignment/) |

## これからの予定

予告された終了、切り替え、施行のうち、2026-12-13 以降のものです。

| 予定の日 | 項目 | 製品・だれの動きか | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12-14 | Anthropic | Claude Design | Claude Design を Claude の中に移し、単体の claude.ai/design は 2026-12-14 まで使えると案内した。Docs、Slides、Design は、無料を含むすべてのプランでベータを終えた。（発表は 2026-10-08） | [公式](https://claude.com/changelog/docs-slides-design-out-of-beta) |
| 2026-12 | 安全 | デジタル庁 | デジタル庁が、ガバメントAI「源内」で約 18 万人の政府職員向けに AI エージェントの利用環境（エージェントチャット）の提供を始め、「源内基準」（ガバナンス・セキュリティ・安全の基準）を公表した。「源内工房」は 2026 年 12 月ごろの導入を目指すとした。（発表は 2026-10-20） | [報道](https://www.digital.go.jp/policies/genai/agent-safety-standard) |
| 2027-01-01 | 安全 | Anthropic | Anthropic が、協調的な脆弱性開示の方針で、公表までの期間を高・重大な深刻度のものは 90 日から 30 日に、それ以外は 45 日に縮めると公表した。（発表は 2026-11-16） | [公式](https://www.anthropic.com/research/coordinated-vulnerability-disclosure-timelines) |
| 2027-01-01 | 規制・法律 | ニューヨーク州（ホークル知事、DIGIT） | ニューヨーク州が、RAISE Act にもとづき、大手のフロンティア AI の開発者が登録するオンラインの窓口を DIGIT が開いたと発表し、独立に先端 AI の安全性と安全保障を検査する New York Center for AI Responsibility and Research（SUNY Binghamton）を立ち上げた。（発表は 2026-11-10） | [公式](https://www.governor.ny.gov/news/governor-hochul-declares-ny-will-lead-nation-ai-science-and-safety-launches-new-research) |
| 2027-02-01 | MCP（Model Context Protocol） | Google（Workspace） | Gmail、Drive、Docs、Calendar などの Workspace の MCP サーバーを一般提供にした。AI エージェントが Workspace のデータを使うときは、MCP サーバーか Workspace CLI を通す形にし、2027-02-01 から技術的に強制する。（発表は 2026-11-24） | [公式](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) |
| 2027-02-01 | 規格・共通の決まり | Microsoft | AI の学習への利用についての共通の指定を robots.txt で使えるようにし、ページ単位の指定と、回答の根拠への利用（グラウンディング）の別の指定も加えると発表した。（発表は 2026-10-30） | [公式](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) |
| 2027-02-26 | Whisper | Whisper（API 版） | API 版（whisper-1）の廃止が通知された。公開版は続く。（発表は 2026-08-26） | [公式](https://developers.openai.com/api/docs/deprecations) |
| 2027-02 | 規制・法律 | ニューヨーク州（キャシー・ホークル知事） | ホークル知事が、AI チャットボットを組み込んだおもちゃの製造、流通、販売を 5 年間禁じる法案（S.9408A/A.11144B）に署名した。（発表は 2026-11-24） | [公式](https://www.governor.ny.gov/news/consumers-begin-their-holiday-shopping-season-governor-hochul-signs-five-year-ban-ai-chatbot) |

## 全体一覧（日付付き）

上の一覧に載せていないサービスも含めて、分類ごとに見渡す資料です。その日の時点の内容で、あとから更新はしません。

- [2026-12-11 時点の全体一覧](snapshots/2026-12-11.md)
