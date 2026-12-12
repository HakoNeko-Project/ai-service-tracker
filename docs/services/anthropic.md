# Anthropic

[← 一覧に戻る](../../README.md)

- **[Claude](https://claude.com/ja)**（汎用の対話）: 長文の読み書きとコード作成に強い対話 AI。
- **[Claude Code](https://claude.com/product/claude-code)**（コーディング）: 端末、IDE、Web で動く、コード作業用の AI エージェント。
- **[Claude Duet](https://claude.com/resources/articles/claude-duet)**（エージェント）: 気にかけるべきことを知らせ、頼まれた作業を進める、自分から動くエージェントのアプリ。Pro、Max、Ultra、Team のプランで使える。

- 課金の型: 個人は Pro・Max・Ultra の月額。法人は Team（席ごと）と Enterprise。Claude Code は無料プランでは使えず、Pro 以上に含まれる。 [公式の料金ページ](https://claude.com/ja-jp/pricing)
- 追う範囲: Claude、Claude Code、Claude Duet のモデル、機能、プラン、提供の終了。API だけの変更は載せない。
- 確かめた日と範囲: 2026-12-11、日本語の料金ページ、Claude Code の製品ページ、Claude Duet の案内の記事
- 注意: Claude Duet は、EEA、英国、スイスではまだ使えない（2026-12-10 の案内）。日本で使えることは、報道（ITmedia）による。

## 更新の記録

| 日付 | 製品 | 種類 | 内容 | 出どころ |
|---|---|---|---|---|
| 2026-12-10 | Claude Code | 料金 | 契約者が Claude Code の高速モードを使った分は、利用クレジットから引かれるようになった。 ※対象のプランの細かい範囲は記載がない。 | [公式](https://code.claude.com/docs/en/changelog) |
| 2026-12-10 | Claude Duet | 仕様 | Claude Duet の研究プレビューを終え、順番待ちをなくした。150 を超える国で、Pro、Max、Ultra、Team のプランから使える。iOS、Android、Mac、Web に対応する。EEA、英国、スイスはまだ対象外。 | [公式](https://claude.com/resources/articles/claude-duet-waitlist-lifted) |
| 2026-12-08 | Claude | 仕様 | 利用規約を改め、広く使われる暗号を破る新しい方法や改良した方法を Claude で作ることを禁止し、暗号解析に関する安全対策を Claude Opus 5.5、Fable 5.2、Mythos 5.2 で広げた。 ※A（Claude の利用規約）にも当たる。Opus のセッションの 0.006% 未満に影響する見込みとページにある。 | [公式](https://claude.com/changelog/cyber-safeguards-cryptanalysis) |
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
