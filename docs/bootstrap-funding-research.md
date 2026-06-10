# ブートストラップ資金調達 リサーチレポート

> 対象: **Hers Health Technologies Inc.**（日本のフェムテック/ヘルステック・スタートアップ、創業直後・PMF前フェーズ）
> 目的: ブートストラップ（外部出資に頼らず自己資金・売上で立ち上げ／成長させる手法）の理解、国内外の事例収集、Hersへの適応プランの策定
> 作成日: 2026-06-10 ／ 調査手法: 5アングルの並列Web調査＋複数ソースでの三角検証

---

## 0. エグゼクティブ・サマリー（結論先出し）

1. **ブートストラップ＝株式を渡さずに自己資金・売上・利益再投資・前受金・デット・補助金で事業を作る手法。** 最大の利点は「経営の100%コントロールと強い財務規律」、最大の弱点は「成長の遅さと創業者個人へのリスク集中」。
2. **純ブートストラップが向くのは「低資本・高粗利・在庫レス」の事業（SaaS／サービス）。** ヘルステック/フェムテックは規制・臨床エビデンス・信頼コストが重く、**フル機能の医療プロダクトは純ブートストラップだけで到達しにくい**。実際、日本のフェムテックで「VC調達ゼロで黒字化」した著名事例はほぼ存在せず、**多くがVC/事業会社から1〜10億円を調達**している（＝Hersの仮説どおり）。
3. **したがってHersの現実解は「純ブートストラップ」ではなく「ハイブリッド」。** すなわち **①まずブートストラップ＋非希薄化資金（公庫融資・補助金・クラファン前受金）でPMFを検証 → ②トラクションを作って交渉力を高めてから、必要な局面でVC調達にアクセルを踏む**。これは日本のシード投資の標準ツール（J-KISS）の設計思想とも一致する。
4. **Hersが「いま」やるべきは、ロードマップを「規制が軽くキャッシュを生む入口プロダクト」と「規制が重い本丸」に分け、前者をブートストラップで回しながら後者の調達準備をすること。** ロールモデルは海外の女性向けブートストラップ成功例（**Spanx＝自己資金$5,000→$12億売却**、**Thinx＝Kickstarter先行販売**）と、国内D2Cの財務優等生（**北の達人＝営業利益率29%・自己資本比率85.9%**）、増資ゼロ上場の**クラシコム**。

---

## 1. ブートストラップとは何か

### 1.1 定義
- 個人貯蓄・初期売上・利益の再投資・スウェットエクイティ（労働の現物出資）を元手に、外部のVC/エンジェル出資にほとんど頼らず事業を立ち上げ・成長させる手法。語源は「自分のブーツのひもを引いて自力で立つ（pull oneself up by the bootstraps）」。
- 日本語では「ブートストラッピング」とも。「コストを最小限に抑え、初期収益を再投資して成長させる、外部投資なしのアプローチ」。
- 出典: [Founder Institute](https://fi.co/insight/the-pros-and-cons-of-bootstrapping) / [Stripe](https://stripe.com/resources/more/the-bootstrapping-guide-for-startups-what-entrepreneurs-need-to-know) / [EXPACT](https://expact.jp/bootstrapping/)

### 1.2 VC調達（エクイティ）との対比

| 観点 | ブートストラップ | VC調達（エクイティ） |
|---|---|---|
| 株式希薄化 | なし（100%保持） | 大。シード→Bで創業者持分が中央値〜23%程度まで低下 |
| 経営の自由度 | 高い（全意思決定を自分で） | 低下（投資家関与・取締役会・方針順守） |
| 成長スピード | 緩やか（内部キャッシュフロー依存） | 速い（資本で急拡大・採用・シェア獲得） |
| リスクの所在 | 創業者個人（自己資金・個人債務） | 投資家とリスク分散（返済義務なしの資本） |
| 出口戦略 | 自由（売却・上場・継続いずれも自分次第） | EXIT（IPO/M&A）圧力。成長鈍化時の早期回収リスク |
| 規律 | 強い財務規律が初日から身につく | 資金潤沢ゆえ浪費リスク |
| 向く事業 | 低資本・高粗利のSaaS/サービス | 資本集約・勝者総取り・要急成長 |

- 希薄化の実データ（VC側）: Cartaによると創業チームの中央値持分はシード後 約56%、シリーズA後 約36%、シリーズB後 約23%。Coral Capitalは健全目安として「1ラウンドあたり希薄化20%以内・バリュエーション倍増」の“倍々モデル”を提示。
- 出典: [EquityList](https://www.equitylist.co/blog-post/founder-ownership-by-round) / [SaaStr/Carta](https://www.saastr.com/carta-the-actual-real-dilution-from-series-a-b-c-and-d-rounds/) / [Coral Capital 倍々モデル](https://coralcap.co/2020/11/the-doubling-model-for-fundraising/)

### 1.3 メリット / デメリット

**メリット**
- 経営の完全なコントロールと意思決定の自由（希薄化なし）。
- 強い財務規律・資本効率思考が初日から身につく。
- 自己資本比率が高くなり、後の金融機関借入審査で有利。
- 後から調達する場合、実績がある分、より有利な条件（放出株式が少ない）で交渉できる。

**デメリット**
- 資本制約による成長の遅さ（マーケ・製品開発・採用への投資が制限）。
- 個人の財務リスクが高い（自己資金・個人債務を投入、失敗時は全損）。
- 競合がVCで急拡大する“時間勝負”の市場では不利になりうる。
- 創業者が多役を兼任しバーンアウトのリスク。

出典: [Founder Institute](https://fi.co/insight/the-pros-and-cons-of-bootstrapping) / [EXPACT](https://expact.jp/bootstrapping/) / [HSBC Innovation Banking](https://www.hsbcinnovationbanking.com/en/resources/bootstrapping-vs-venture-capital) / [Barraza Carlos](https://barrazacarlos.com/advantages-and-disadvantages-of-bootstrapping)

### 1.4 典型的な手法
- 自己資金／貯蓄、スウェットエクイティ。
- 利益の再投資（配当せず事業拡大に回す）。
- **顧客からの前払い／サブスク前受金**（割引・特典と引き換えに前払いを促し、キャッシュを先に得て次の投資に回す。会計上は「契約負債」）。
- リーン運営／固定費圧縮。
- デットファイナンス（銀行借入・公的融資など、株式を渡さない負債調達）。
- 補助金／助成金（返済不要の資金）。
- **「ラーメン・プロフィタブル」を早期達成**（Paul Graham提唱）。創業者の最低生活費＋必須コストを月商で賄える状態。これで “default dead（放置で倒産）” から “default alive（放置でも存続）” へ転換し、不利な条件での調達を強いられず交渉力を持てる。
- 出典: [Paul Graham “Ramen Profitable”](https://www.paulgraham.com/ramenprofitable.html) / [野村證券（デットファイナンス）](https://www.nomura.co.jp/terms/japan/te/debt_finance.html) / [クロジカ（前受金）](https://kurojica.com/invoice/blog/3752/)

### 1.5 向き／不向き
- **向く**: 在庫・多額初期投資が不要なサービス業、ニッチ/マイクロSaaS（経常収益・粗利70〜85%・限界費用ほぼゼロという構造的優位で黒字化しやすい）。
- **不向き**: ハードウェア、ディープテック、バイオテック等、収益化前に多額のR&D・先行投資が必要な資本集約型。勝者総取りで「スピードが唯一の堀」となる市場。
- 出典: [Founderpath](https://founderpath.com/blog/bootstrapping-startup) / [J.P. Morgan](https://www.jpmorgan.com/insights/business-planning/bootstrapping-your-startup-a-business-guide-for-entrepreneurs) / [Rho](https://www.rho.co/blog/bootstrapping-vs-venture-capital)

---

## 2. 事例集（出典付き・確度を明記）

### 2.1 海外 ★ロールモデル（女性向け／D2C／SaaS）

| 企業 | 領域 | 手法 | 数字 | 出典 |
|---|---|---|---|---|
| **Spanx** | 女性向けシェイプウェア（フェムテック隣接） | 完全自己資金。21年間 外部投資家ゼロ | 貯金**$5,000**で創業、初年度から黒字・初年度売上$400万、2021年に評価額**$12億**でBlackstoneへ過半数売却 | [Fortune](https://fortune.com/2025/09/20/sara-blakely-spanx-fax-machines-investors-career-advice/) |
| **Thinx** | フェムテック（吸水ショーツ） | **Kickstarter先行販売**でローンチ→D2C。後にCVC導入 | 2018年 年商$5,000万、最終Kimberly-Clarkが総額$2.3億超で買収 | [Fortune](https://fortune.com/2024/05/28/thinx-period-underwear-kimberly-clark-layoffs/) |
| **Mailchimp** | SaaS（メールマーケ） | **VC調達ゼロ**で20年 | 2021年にIntuitが**約$120億**で買収（売却時ARR約$8億）。史上最大のブートストラップEXIT | [TinySeed](https://tinyseed.com/latest/the-biggest-bootstrap-exit-ever-mailchimp-sells-for-12b) / [Coral Capital](https://coralcap.co/2021/10/mailchimp/) |
| **37signals / Basecamp** | SaaS | VC拒否・完全ブートストラップ | 創業者が各$1万のみ出資。従業員80人未満で顧客10万超、年間数千万ドル利益、25年毎月黒字 | [Practical Founders](https://practicalfounders.com/podcast/jason-fried-podcast-20-years-bootstrapping-basecamp-37signals/) |
| **ConvertKit (Kit)** | SaaS（クリエイター向けメール） | 資金調達ゼロ。コンテンツマーケ中心の低コスト集客 | MRR$2千（2013）→ARR$4,380万（2024） | [GetLatka](https://getlatka.com/companies/convertkit) |
| **Wistia** | SaaS（動画ホスティング） | 実質ブートストラップ。**デット$17.3Mで投資家を買い戻し**独立維持 | 売上ランレート$3,200万（2018）→後に$4,000万・利益$600万 | [Accel-KKR](https://www.accel-kkr.com/wistia-raises-17-million-to-buyout-investors/) |
| **Tuft & Needle** | D2C（マットレス） | 自己資金$6,000＋銀行融資$50万。VCオファー辞退 | 初月から黒字、最終**売上$1億超**で統合 | [Sramana Mitra](https://www.sramanamitra.com/2025/10/28/best-of-bootstrapping-bootstrapped-tuft-needle-to-over-100m/) |
| **Beardbrand** | D2C（グルーミング） | Shopify$30から、投資家ゼロ・利益再投資 | $30から短期で7桁規模（現年商は未確認） | [Practical Ecommerce](https://www.practicalecommerce.com/2-bootstrapped-d2c-brands-1-ceo) |

### 2.2 国内 ★純ブートストラップ／自己資金成長の優等生

| 企業 | 領域 | 手法 | 数字 | 出典 |
|---|---|---|---|---|
| **クラシコム**（北欧、暮らしの道具店） | D2C・ECメディア | **増資ゼロ**。自己資金・親族出資のみで成長、広告に頼らず黒字 | 2021年7月期 売上約45.3億円・営業利益約7.8億円（営業利益率約17.6%）。2022年に**増資せず東証グロース上場** | [Business Insider](https://www.businessinsider.jp/post-257134) / [日経クロストレンド](https://xtrend.nikkei.com/atcl/contents/casestudy/00012/00974/) |
| **北の達人コーポレーション** | D2C（化粧品・健康食品、定期購入） | 厳選少量開発・実質ネットキャッシュ経営 | 売上約100億・**営業利益率29%**、**自己資本比率85.9%**、現金が有利子負債を上回る（2020年2月期） | [ZUU online](https://zuuonline.com/archives/232923) / [ネットショップ担当者フォーラム](https://netshop.impress.co.jp/node/8997) |
| **キーエンス** | FAセンサー（ファブレス） | **無借金経営**を創業者が貫徹 | 自己資本比率90%超、営業利益率約50% | [The社史](https://the-shashi.com/tse/6861/) / [ライブドアニュース](https://news.livedoor.com/article/detail/13756422/) |
| **ピクシブ** | イラストSNS | **受託→自社プロダクト転換**。立ち上げ期は自己資金＋借入 | 公開2年で会員100万人超 | [INTERNET Watch](https://internet.watch.impress.co.jp/docs/column/president/299440.html) |
| **面白法人カヤック** | ゲーム・Webコンテンツ | 創業〜2011は外部資金なし・受託再投資。その後VC＋上場 | 売上 約1.2億（2005）→約28億（2013） | [Wikipedia/沿革](https://www.kayac.com/company/history) |
| **ソニックガーデン** | 「納品のない受託開発」 | 月額定額ストック型でCF安定、外部資本に頼らない小さな会社経営 | （売上非公表） | [代表倉貫について](https://www.sonicgarden.jp/kuranuki) |
| **ベイジ** | BtoB Web制作 | 「無理をしない」自己資金・受託成長 | 従業員44名（2024）、2021は売上前年比150%超 | [ミエルカ](https://mieru-ca.com/blog/special/exploration/baigie/) |
| **SISI** | D2C（クリーンビューティー） | **Makuake先行販売**でテストマーケ | 開始15分で目標30万円達成、最終達成率949% | [WWD JAPAN](https://www.wwdjapan.com/articles/1188358) |
| **ai crew** | AI広告動画制作（2024設立） | 「VC調達も銀行借入も今は不要」。AIで立ち上げコスト激減 | — | [日本経済新聞](https://www.nikkei.com/article/DGXZQOUC04DCE0U6A600C2000000/) |

> 「VC調達しない」方針の代表的発言: クラシコム青木氏「投資家がいないため上場やM&Aを株主から求められない」「借入が返済のために事業を続けざるを得ない状況を生む怖さ」（[Business Insider](https://www.businessinsider.jp/post-257134)）。

### 2.3 重要な発見 — 日本のフェムテックは「ほぼ全社VC調達」

検証可能な「VC調達ゼロで黒字化した日本のフェムテック」は**発見できず**。代表企業はいずれも調達済み（＝Hersの仮説を裏付け）。Hersに近い領域での現実的パターンは **「スモールスタートD2C → 事業会社/大手へEXIT」**（わたし漢方→アイセイ薬局、トリコ/FUJIMI→ポーラ・オルビス）。純ブートストラップのロールモデルは海外（Spanx, Thinx）に求めるのが妥当。

| 企業 | ラウンド | 金額 | 時期 | 出典 |
|---|---|---|---|---|
| fermata | シリーズA | 総額**2.1億円**（伊藤忠と資本業務提携） | 2022/4 | [日経](https://www.nikkei.com/article/DGXZQOUC061QP0W2A500C2000000/) / [伊藤忠](https://www.itochu.co.jp/ja/news/press/2022/220520.html) |
| vivola | プレシリーズA | 約**1.2億円** | 2022/7 | [創業手帳](https://sogyotecho.jp/news/20220712vivola/) |
| ファミワン | プレA→シリーズA | 1.5億→累計**3.1億円**（→2024年累計4.5億円） | 2020〜2024 | [THE BRIDGE](https://thebridge.jp/2020/04/famione-pre-series-a-round-funding) / [famione](https://famione.co.jp/2022/06/02/202205_funding/) |
| Dioseve | シリーズA | 総額**10億円**（累計約14.2億） | 2024/6-7 | [日経BPバイオ](https://bio.nikkeibp.co.jp/atcl/release/24/06/28/20882/) |
| ARCH（不妊治療DX） | シリーズA | **9億円**（デット含む、累計11.3億） | 2024/11 | [THE BRIDGE](https://thebridge.jp/2024/11/arch-series-a-round-funding) |
| menopeer | シード | 非開示 | 2024/7 | [THE BRIDGE](https://thebridge.jp/2024/07/menopeer-seed-round-funding) |
| mederi | 事業会社割当 | 非開示（セルソース／前澤ファンド） | 2021・2023 | [創業手帳](https://sogyotecho.jp/news/20231106mederi/) |

> 相場感: 消費者向けサービス系のシード〜プレAは**1〜2億円**帯、生殖医療など研究開発・資本集約型のシリーズAは**9〜10億円**へ二極化。

### 市場データ（フェムテック）
- **世界市場**: 2024年 約**$393億**→2030年 **$972.5億**（CAGR 16.37%、Grand View Research）。「2025年5.5兆円」は**世界市場**の数字で、日本市場ではない点に注意。
- **日本市場**: 約**798億円**規模（2024年見込み・二次情報）。一方、経産省は月経・妊娠・更年期の生産性向上による**経済効果を年間約2兆円**、月経随伴症状の労働損失を約**4,900億円**と試算。
- 出典: [Grand View Research](https://www.grandviewresearch.com/industry-analysis/femtech-market-report) / [経産省フェムテック施策](https://www.meti.go.jp/policy/economy/jinzai/diversity/femtech/femtech.html) / [ツムラ（経産省インタビュー）](https://www.tsumura.co.jp/onemorechoice/interview/011/part01.html)

---

## 3. 非希薄化（non-dilutive）資金 — ブートストラップを補完する日本の制度（2025-2026）

> ポイント: 補助金は原則**後払い精算**なので単独では当座資金にならない。王道は **①公庫/制度融資でキャッシュ確保 → ②補助金で投資費用を後から圧縮 → ③クラファンで前受金＋需要検証**。

| # | 制度 | 上限・補助率 | 要点 | 出典 |
|---|---|---|---|---|
| 融資① | 日本政策金融公庫「新規開業・スタートアップ支援資金」 | 限度額**7,200万円**（2024年に約2.4倍拡充）。無担保無保証可、据置5年 | 2024年に自己資金要件は制度上撤廃（審査では依然重視）。創業期の本丸 | [JFC](https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html) |
| 融資② | 信用保証協会＋自治体制度融資 | 創業関連保証等で合計**3,500万円**（協会保証） | 自治体の利子補給・保証料補助で実質コスト減。スタートアップ創出促進保証は経営者保証なし | [経産省](https://www.meti.go.jp/policy/economy/kyosoryoku_kyoka/sougyou.html) |
| 補助③ | 小規模事業者持続化補助金 | 通常**50万円**（特例で増額）、補助率**2/3** | **創業直後に最も現実的。** 販路開拓・Web・展示会費用 | [中小機構](https://seisansei.smrj.go.jp/subsidy_guide/subsidy_info/r7_schedule.html) |
| 補助④ | ものづくり補助金（第19次） | **750万〜2,500万円**、補助率1/2（小規模2/3） | 革新的製品・設備投資。収益納付は2025年廃止。PMF後向き | [公募要領](https://portal.monodukuri-hojo.jp/) |
| 補助⑤ | IT導入補助金2025（2026は「デジタル化・AI導入補助金」へ再編） | 50万〜450万円、補助率1/2 | 会計・受発注・決済ソフト導入。バックオフィス効率化に | [IT導入補助金](https://it-shien.smrj.go.jp/) |
| 補助⑥ | 東京都創業助成金（都内限定） | **400万円**、補助率2/3 | 手厚いが**指定創業支援プログラム利用が必須要件**。逆算準備を | [東京都創業NET](https://www.tokyo-sogyo-net.metro.tokyo.lg.jp/finance/sogyo_josei.html) |
| 助成⑦ | キャリアアップ助成金 正社員化コース | 1人**最大80万円**（中小・重点対象） | 「有期→正社員転換」で初期人件費を圧縮。採用設計に織り込む | [補助金ポータル](https://hojyokin-portal.jp/columns/career-up_summary) |
| 前受⑧ | 購入型クラファン（Makuake/CAMPFIRE） | 手数料17%前後 | **前受金＋PMF前の需要検証を同時に。** Makuake累計1,100億円・成功率約86〜90% | [CAMPFIRE統計](https://camp-fire.jp/stats) |
| 特化⑨ | 経産省フェムテック等サポートサービス実証事業費補助金 | 連携体の実証経費を補助 | **領域特化。** 医療機関・導入企業との連携体組成が前提（体制が整った段階向け） | [経産省 令和7年度公募](https://www.meti.go.jp/information/publicoffer/kobo/2025/k250203007.html) |
| 特化⑩ | 東京都「フェムテック開発支援・普及促進事業」 | 上限・補助率は要確認 | 都のフェムテック特化助成 | [東京都中小企業振興公社](https://www.tokyo-kosha.or.jp/support/josei/jigyo/femtech/index.html) |

---

## 4. ブートストラップ → VC へ切り替える判断チェックリスト

YESが多いほど「VC調達寄り」。Hersは特にF（規制）に該当しやすい点に注意。

- **A. 生存（Default Alive / Dead）**: 追加調達なしで資金枯渇前に黒字化に到達できるか? できない→調達前提。「VCがないと立てない事業はビジネスではなくPowerPoint」（[Paul Graham](https://paulgraham.com/aord.html)）。
- **B. PMF**: 基本的なPMFを達成し、再現性ある獲得チャネルを1つ見つけたか? YES→アクセルを踏む局面。NO→低コストで検証を優先（ブートストラップ向き）。
- **C. ユニットエコノミクス**: LTV:CAC ≧ 3 を累計約1.5億円未満の支出で達成できるか? できる→ブートストラップ現実的。回収が長くブリッジが要る→VC向き。
- **D. 市場の時間競争**: ネットワーク効果・勝者総取りでスピードが勝敗を決めるか? YES→VC（ロケット燃料）。
- **E. 資本集約度**: 収益化前に多額の先行投資（製造・長い販売サイクル）が必要か? YES→VC。
- **F. 規制・エビデンスコスト**: 規制承認・臨床エビデンス・データプライバシー対応に多額・長期の先行投資が要るか? **YES＝ヘルステックの典型→自己資金だけでは到達困難、VC向き。** 投資家側も査読付きアウトカムデータと規制対応実績を“前提条件”として要求する傾向（[Rock Health](https://rockhealth.com/insights/assessing-the-clinical-robustness-of-digital-health-startups/)）。
- **G. コントロール選好**: 独立性・自分のペース・収益性を最優先するか? YES→ブートストラップ（Mailchimp/Basecamp型）。

> ヘルステックで規制が**堀**になる側面もある: いったん承認・信頼を獲得すれば模倣困難。つまりHersは「規制対応＝コストかつ参入障壁」と捉え、そこへ投資できる資本設計を考えるべき。

**ハイブリッド戦略が定石**: PMFと再現性ある収益まではブートストラップ → アクセルが必要になったら選択的に調達。トラクションが事業をデリスクし、交渉ポジションを強くする。日本のシード標準契約 **J-KISS**（Coral Capital公開、返済義務なしの新株予約権型）も「シードで素早く入れてPMF到達→シリーズAで本格交渉」という段階移行を後押しする（[J-KISS](https://coralcap.co/j-kiss/)）。

---

## 5. Hersへの適応プラン（具体アクション）

Hersは「創業直後・PMF前」かつ「フェムテック/ヘルステック（規制が重い）」。よって**純ブートストラップ一本ではなく、ブートストラップで“走れる範囲”を最大化しつつ、本丸の規制プロダクトはハイブリッド調達で攻める**のが現実解。

### Step 1 — 事業を「2階建て」に設計する（最重要）
- **1階＝入口プロダクト（ブートストラップで回す）**: 規制が軽く、早くキャッシュを生む領域。例: 女性の健康に関する**情報コンテンツ／コミュニティ／コーチング、セルフケア物販（D2C）、B2B2C（企業の女性健康支援・健康経営パッケージ）**。粗利が高く前受金（サブスク・年間契約）を取りやすい設計に。
- **2階＝本丸プロダクト（後でVC）**: 医療連携・診療・エビデンスを要する中核機能。1階で得たユーザー・データ・売上を“トラクション”として、シリーズで調達。
- 狙い: 1階で **「ラーメン・プロフィタブル（最低限の固定費を月商で賄う）」** を早期達成し、Default Aliveを確保。

### Step 2 — 非希薄化でキャッシュを作る（希薄化ゼロ）
- **公庫「新規開業・スタートアップ支援資金」**（限度7,200万・無担保無保証・据置5年）を**創業期の土台**に。少額でも自己資金を用意して審査を通す。
- **小規模事業者持続化補助金（〜50万・2/3）** をWeb/販促/展示会に。最初に取りにいく。
- **都内なら東京都創業助成金（400万・2/3）**。指定創業支援プログラム利用が条件なので逆算して準備。
- **購入型クラファン（Makuake/CAMPFIRE）** で1階の物販/サービスを**先行販売**→前受金＋需要検証を同時取得（PMF前テストに最適）。
- **キャリアアップ助成金**は最初の正社員採用を「有期→正社員転換」設計にして取りにいく。

### Step 3 — コストを徹底的に圧縮（リーン運営）
- オフィスを持たずフルリモート（ソニックガーデン型）。固定費＝人件費＋サーバーに集約。
- 内製しすぎず、初期はOEM/外部委託・ノーコード・既存SaaSで検証速度を上げる（IT導入補助金でツール費を圧縮）。
- 「悪魔的に良いと判断した商品のみ出す」厳選開発（北の達人型）で在庫・廃棄リスクを抑制。

### Step 4 — 初期収益化（キャッシュエンジン）
- サブスク／年間前払いを基本に（前受金＝運転資金）。
- B2B2C（健康経営・福利厚生として企業に販売）は単価が大きく回収が早い。フェムテックは経産省の「経済効果2兆円」文脈で**企業の健康経営予算**を取りに行ける。
- まずLTV:CAC ≧ 3 と再現性ある獲得チャネル1つの確立を目標に。

### Step 5 — VC切り替えの“引き金”を事前に決めておく
以下が揃ったら本格調達フェーズへ:
1. 入口プロダクトでPMF＋再現性ある獲得チャネルを確認（チェックリストB）。
2. 本丸（医療連携・エビデンス・規制対応）に**多額・長期の先行投資**が必要と判明（E・F）。
3. 競合がVCで先行し、**時間勝負**になってきた（D）。
- その際は**J-KISS等でシードを素早く入れ→トラクションを背景にシリーズAで好条件交渉**。フェムテック相場は消費者向けで1〜2億円、研究開発型で9〜10億円が目安（セクション2.3）。

### Hersにとっての要注意点
- **規制・エビデンスは“あれば良い”ではなく“前提”。** ここを自己資金だけで賄おうとすると失速する。1階で時間を稼ぎ、2階は調達前提で計画する。
- **個人リスクの集中**に注意（自己資金・個人保証）。公庫の無担保無保証枠・経営者保証なしの制度を優先活用。
- ロールモデルは国内フェムテックの調達企業（資本政策の参考）＋海外のブートストラップ成功（Spanx/Thinxの“先行販売・自己資金で巨大化”の発想）を組み合わせる。

---

## 6. 確度・限界に関する注記

- 本調査はWebSearchベースの複数ソース三角検証で実施。一部URL（PR TIMES本体、各社IR、note等）は取得制限（403）のため二次ソースで代替しており、**重要数字（クラシコム売上、北の達人利益率、各社調達額、市場規模）は最終確定前に一次資料での再確認を推奨**。
- 制度の金額・要件は**2025年度（令和7年度）時点**。年度で変動するため申請前に各公式サイトで最新版を確認。「IT導入補助金」は2026年度から「デジタル化・AI導入補助金」へ再編。
- 「未確認」と本文に明記した項目（ステルラ等の調達額、一部海外企業の現年商、シード中央値の定義差〔4,000万 / 8,360万 / 6,790万円〕など）は裏取りできなかったもの。

---

### 主要ソース（抜粋）
Paul Graham [Ramen Profitable](https://www.paulgraham.com/ramenprofitable.html) / [Default Alive or Dead](https://paulgraham.com/aord.html)・Coral Capital [Mailchimp](https://coralcap.co/2021/10/mailchimp/) / [倍々モデル](https://coralcap.co/2020/11/the-doubling-model-for-fundraising/) / [J-KISS](https://coralcap.co/j-kiss/)・[Business Insider クラシコム](https://www.businessinsider.jp/post-257134)・[日経 ブートストラップ](https://www.nikkei.com/article/DGXZQOUC04DCE0U6A600C2000000/)・[ZUU online 北の達人](https://zuuonline.com/archives/232923)・[Fortune Spanx](https://fortune.com/2025/09/20/sara-blakely-spanx-fax-machines-investors-career-advice/)・[TinySeed Mailchimp](https://tinyseed.com/latest/the-biggest-bootstrap-exit-ever-mailchimp-sells-for-12b)・[JFC 新規開業資金](https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html)・[経産省 フェムテック](https://www.meti.go.jp/policy/economy/jinzai/diversity/femtech/femtech.html)・[Grand View Research](https://www.grandviewresearch.com/industry-analysis/femtech-market-report)・[Rock Health](https://rockhealth.com/insights/assessing-the-clinical-robustness-of-digital-health-startups/)
