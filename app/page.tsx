"use client";
import { useState } from "react";
import Image from "next/image";

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-0.5">
    <path d="M2 7l3.5 3.5 6.5-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const NavBar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080c14]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 relative">
            <Image src="/logo.png" alt="Forever Amusement" fill className="object-contain" />
          </div>
          <span className="text-white font-black tracking-widest text-sm hidden sm:block">FOREVER AMUSEMENT</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {[
            ["サービス", "#services"],
            ["動画", "#media"],
            ["実績", "#results"],
            ["料金", "#pricing"],
            ["チーム", "#team"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="text-white/60 hover:text-white text-sm transition-colors">{label}</a>
          ))}
          <a href="#contact" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors">
            お問い合わせ
          </a>
        </div>
        <button className="md:hidden text-white/70 p-1" onClick={() => setOpen(!open)} aria-label="メニュー">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            }
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#0d1117] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {[["サービス","#services"],["動画","#media"],["実績","#results"],["料金","#pricing"],["チーム","#team"]].map(([l,h])=>(
            <a key={h} href={h} className="text-white/70 text-sm" onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a href="#contact" className="bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full text-center" onClick={() => setOpen(false)}>お問い合わせ</a>
        </div>
      )}
    </nav>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080c14]">
      <NavBar />

      {/* Hero */}
      <section className="hero-bg dot-pattern min-h-screen flex flex-col items-center justify-center pt-20 pb-20 px-6 text-center relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl">
          <div className="w-36 h-36 relative animate-float">
            <Image src="/logo.png" alt="Forever Amusement" fill className="object-contain" />
          </div>
          <div>
            <div className="inline-block border border-white/10 rounded-full px-4 py-1.5 text-white/50 text-xs tracking-widest mb-6">
              SNS Marketing × Business Growth Partner
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
              FOREVER<br />AMUSEMENT
            </h1>
            <p className="text-white/40 text-sm md:text-base tracking-widest mt-4">すべての大人に、ワクワクを。</p>
          </div>
          <p className="text-white/65 text-base md:text-lg leading-relaxed max-w-2xl">
            SNSの運用代行ではなく、<strong className="text-white">組織に根付く「発信力」という経営資産</strong>を作る。<br/>
            総フォロワー60万人の実績をもとに、決裁者層へ直接届けるコンテンツで売上にコミットします。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#contact" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-full transition-all hover:scale-105">
              無料相談を予約する
            </a>
            <a href="#services" className="border border-white/20 hover:border-white/40 text-white/80 font-semibold px-8 py-3.5 rounded-full transition-all">
              サービスを見る
            </a>
          </div>
          <div className="grid grid-cols-3 gap-8 md:gap-16 mt-6 pt-8 border-t border-white/10 w-full max-w-lg">
            {[
              {value:"60万+", label:"代表フォロワー数"},
              {value:"3,000万", label:"月間再生数"},
              {value:"10社+", label:"支援実績"},
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-black gradient-text">{s.value}</div>
                <div className="text-white/50 text-xs mt-1 tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-[#050810] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">The Problem</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4 leading-tight">
              多くのSNS支援が<span className="text-red-400">成果につながらない</span>理由
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num:"01",
                title:"運用代行の罠",
                desc:"投稿を外注するだけでは、企業の発信力は育たない。契約終了とともに、ノウハウも資産も何も残らない。"
              },
              {
                num:"02",
                title:"経営層が不在",
                desc:"担当者レベルで完結する運用は、企業の思想やビジョンを伝えられない。経営の意図が抜け落ちた発信になる。"
              },
              {
                num:"03",
                title:"KPIのズレ",
                desc:"フォロワー数やエンゲージメント率の追求が、売上や事業成長と切り離されている。"
              },
              {
                num:"04",
                title:"テンプレートの限界",
                desc:"どの企業も同じ型の施策では差別化できない。ブランドとしての独自性が失われ、埋没していく。"
              },
            ].map(p => (
              <div key={p.num} className="section-card rounded-2xl p-6 card-hover relative overflow-hidden">
                <div className="absolute top-4 right-4 text-5xl font-black text-white/5">{p.num}</div>
                <div className="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                  <span className="text-red-400 text-xs font-black">{p.num}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{p.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 border border-white/8 rounded-3xl p-10 text-center bg-white/2">
            <p className="text-white/50 text-base mb-4">「SNSをやること」が目的になっていませんか？</p>
            <p className="text-white font-bold text-xl md:text-2xl leading-relaxed">
              本当に必要なのは、<span className="gradient-text">組織に根付く「発信力」という経営資産</span>です。
            </p>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-[#080c14] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase rounded-full px-4 py-1.5 mb-4">Our Advantages</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              私たちが成果を出せる<br/><span className="gradient-text">3つの理由</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                num:"01",
                title:"リーチの質",
                subtitle:"Decision Maker Direct Reach",
                desc:"総フォロワー60万人のメディアを通じて、一般層ではなく決裁権を持つ経営者・役員層へ直接届ける。意思決定者に響くコンテンツ設計で、最短距離でビジネスチャンスを創出します。"
              },
              {
                num:"02",
                title:"実績の説得力",
                subtitle:"Proven Track Record",
                desc:"自らTikTok・YouTube・Instagramで総フォロワー60万人を作り上げた代表が直接担当。机上の理論ではなく、実体験に基づく再現性の高いノウハウを提供します。"
              },
              {
                num:"03",
                title:"事業成長へのコミット",
                subtitle:"KGI-Oriented Partnership",
                desc:"SNS運用代行にとどまらず、事業開発パートナーとして参画。認知獲得だけでなく、実際の売上・商談数（KGI）まで責任を持ってコミットします。"
              },
            ].map(a => (
              <div key={a.num} className="section-card rounded-2xl p-8 card-hover relative overflow-hidden flex flex-col gap-5">
                <div className="absolute top-4 right-5 text-6xl font-black text-white/4">{a.num}</div>
                <div className="w-12 h-12 rounded-full bg-blue-600/15 border border-blue-500/20 flex items-center justify-center">
                  <span className="text-blue-400 font-black text-sm">{a.num}</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">{a.title}</h3>
                  <p className="text-blue-400 text-xs mt-1 font-semibold tracking-wider uppercase">{a.subtitle}</p>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-[#050810] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Competitive Landscape</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4">他社との違い</h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/8">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-5 px-5 text-white/40 font-normal text-left text-xs"></th>
                  {["大手広告代理店","SNS専門会社","フリーランス等"].map(h => (
                    <th key={h} className="py-5 px-4 text-white/40 font-normal text-center text-xs">{h}</th>
                  ))}
                  <th className="py-5 px-4 border-l border-emerald-500/20 bg-emerald-950/20">
                    <div className="flex flex-col items-center gap-1">
                      <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded">RECOMMENDED</span>
                      <span className="text-emerald-400 font-bold text-sm">Forever Amusement</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["ターゲット層","大手企業・マス層","若年層・一般層","中小・個人事業主","BtoB・経営者層"],
                  ["提供形態","大規模キャンペーン\nメディアバイイング","アカウント運用代行\nキャンペーン事務局","作業切り出し\nスポット対応","戦略設計＋実行支援\n＋営業指導"],
                  ["価格帯","高額（数千万〜）","中価格（月額数十万〜）","低価格（案件単位）","中〜高（成果報酬可）"],
                  ["強み","圧倒的な知名度","プラットフォーム知識","安価で柔軟","代表直接・売上コミット"],
                  ["留意点","費用対効果が不透明","「運用」が目的化","品質のばらつき","大規模マス広告は専門外"],
                ].map((row, ri) => (
                  <tr key={ri} className="border-b border-white/5">
                    <td className="py-5 px-5 text-white/60 font-semibold text-xs">{row[0]}</td>
                    {row.slice(1,4).map((cell,ci) => (
                      <td key={ci} className="py-5 px-4 text-white/40 text-xs text-center whitespace-pre-line">{cell}</td>
                    ))}
                    <td className="py-5 px-4 text-emerald-400 text-xs text-center font-semibold whitespace-pre-line bg-emerald-950/20 border-l border-emerald-500/10">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#080c14] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Two Approaches</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4">
              発信力を最大化する<br/><span className="gradient-text">2つのアプローチ</span>
            </h2>
          </div>

          {/* Overview */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            <div className="bg-blue-950/20 border border-blue-500/20 rounded-2xl p-8 card-hover">
              <div className="mb-1 text-blue-400 text-xs font-bold tracking-widest uppercase">Approach A</div>
              <h3 className="text-white font-black text-2xl mt-2 mb-1">外部PR</h3>
              <p className="text-white/40 text-sm mb-6">即効性重視 — 短期ブースト</p>
              <p className="text-white/65 text-sm leading-relaxed">
                60万フォロワーの「よーたろch」を通じて、決裁者層に直接リーチ。
                第三者メディアの信頼性を活かして、迅速に認知を拡大し短期成果を創出します。
              </p>
            </div>
            <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-8 card-hover">
              <div className="mb-1 text-emerald-400 text-xs font-bold tracking-widest uppercase">Approach B</div>
              <h3 className="text-white font-black text-2xl mt-2 mb-1">内部強化</h3>
              <p className="text-white/40 text-sm mb-6">持続性重視 — 中長期・資産構築</p>
              <p className="text-white/65 text-sm leading-relaxed">
                経営者・社員自身がメディアとなり、組織全体の発信力を内製化。
                外部依存から脱却し、将来にわたり積み上がる経営資産を形成します。
              </p>
            </div>
          </div>

          {/* Approach A Detail */}
          <div className="mb-20">
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-bold px-4 py-2 rounded-full">Approach A</span>
              <h3 className="text-white font-black text-xl md:text-2xl">「よーたろch」PRプラン ― 決裁者層への直接リーチ</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                {[
                  {
                    title:"視聴者の35%が経営者・役員",
                    desc:"BtoB商材の導入決定権を持つビジネスパーソンに直接届く。一般層向け広告では到達できない層へのリーチを実現します。"
                  },
                  {
                    title:"中心層は34〜54歳のミドル世代",
                    desc:"若年層向けのイメージが強い縦型動画ですが、当チャンネルは34〜54歳がメイン。情報収集・学びを目的に視聴する層のため、PR動画への受容性も高い。"
                  },
                  {
                    title:"3媒体合計で月間3,000万再生",
                    desc:"TikTok・YouTube・Instagramを横断する圧倒的なリーチ。フロー型（拡散）とストック型（蓄積）の両方を組み合わせた資産性の高いメディア構造です。"
                  },
                ].map(item => (
                  <div key={item.title} className="section-card rounded-xl p-5">
                    <h4 className="text-white font-bold text-sm mb-2">{item.title}</h4>
                    <p className="text-white/55 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="section-card rounded-2xl p-6 flex flex-col gap-5">
                <h4 className="text-white font-bold text-sm text-center border-b border-white/10 pb-4">チャンネルデータ</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0d1520] rounded-xl p-4 text-center">
                    <div className="text-white/40 text-xs mb-1">経営者・役員の割合</div>
                    <div className="text-blue-400 font-black text-3xl">35%</div>
                  </div>
                  <div className="bg-[#0d1520] rounded-xl p-4 text-center">
                    <div className="text-white/40 text-xs mb-1">男女比</div>
                    <div className="text-blue-400 font-black text-xl">男性 9割</div>
                  </div>
                </div>
                <div className="bg-[#0d1520] rounded-xl p-4">
                  <div className="text-white/40 text-xs mb-3">年齢層分布</div>
                  {[
                    {label:"〜17歳", pct:5, width:"8%"},
                    {label:"18-34歳", pct:20, width:"30%"},
                    {label:"34-54歳", pct:55, width:"82%"},
                    {label:"54歳〜", pct:20, width:"30%"},
                  ].map(bar => (
                    <div key={bar.label} className="flex items-center gap-3 mb-2">
                      <div className="text-white/50 text-xs w-14 shrink-0">{bar.label}</div>
                      <div className="flex-1 bg-white/5 rounded-full h-2.5">
                        <div className="bg-blue-500 rounded-full h-2.5" style={{width: bar.width}}/>
                      </div>
                      <div className="text-white/50 text-xs w-8">{bar.pct}%</div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="text-white/40 text-xs text-center mb-3">月間再生数（3媒体合計）</div>
                  <div className="text-center text-4xl font-black gradient-text mb-4">3,000万回</div>
                  <div className="flex justify-around">
                    {[
                      {name:"TikTok",val:"1,800万"},
                      {name:"YouTube",val:"800万"},
                      {name:"Instagram",val:"400万"},
                    ].map(s => (
                      <div key={s.name} className="text-center">
                        <div className="text-white font-bold text-lg">{s.val}</div>
                        <div className="text-white/30 text-xs">{s.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Approach B Detail */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-4 py-2 rounded-full">Approach B</span>
              <h3 className="text-white font-black text-xl md:text-2xl">発信力を組織の中に内製化する</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="section-card rounded-2xl p-8 card-hover">
                <div className="mb-1 text-emerald-400 text-xs font-bold tracking-widest">Model 01</div>
                <h4 className="text-white font-black text-xl mb-1">Executive Branding</h4>
                <p className="text-white/40 text-sm mb-5">経営者ブランディング</p>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  経営者自身がメディアとなり、思想・ビジョン・専門知識を直接発信。強力な個人ブランドを確立し、採用・営業・投資家向けの信頼構築を加速します。
                </p>
                <div className="flex flex-col gap-2">
                  {["戦略設計（ターゲット分析・競合調査・ポジショニング）","コンテンツ企画（ストーリー設計・台本制作・撮影ディレクション）","出演コーチング（話し方・カメラワーク）","編集レビュー（品質管理・ブランド統一）","効果測定・改善提案"].map(item => (
                    <div key={item} className="flex items-start gap-2 text-white/60 text-xs">
                      <span className="text-emerald-500 mt-0.5"><CheckIcon /></span>{item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-card rounded-2xl p-8 card-hover">
                <div className="mb-1 text-emerald-400 text-xs font-bold tracking-widest">Model 02</div>
                <h4 className="text-white font-black text-xl mb-1">Team Coaching</h4>
                <p className="text-white/40 text-sm mb-5">チーム育成・運用支援</p>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  社員・アンバサダーなど複数名を同時に育成。個人依存ではなく、組織全体として持続可能なメディア運用体制を構築します。
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {title:"週次1on1コーチング",desc:"個別指導でスキル・モチベーションを継続的に向上"},
                    {title:"編集ガイドライン策定",desc:"誰でも一定品質を再現できるブランド基準を整備"},
                    {title:"営業・クロージング指導",desc:"SNS認知から商談・成約まで一貫して指導"},
                    {title:"運用体制設計",desc:"KPI設計から投稿・分析のワークフローを最適化"},
                  ].map(item => (
                    <div key={item.title} className="bg-white/3 rounded-xl p-3">
                      <div className="text-white text-xs font-semibold mb-1">{item.title}</div>
                      <div className="text-white/40 text-xs">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media / Video */}
      <section id="media" className="bg-[#050810] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Media</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4">
              代表メディア — <span className="gradient-text">よーたろch</span>
            </h2>
            <p className="text-white/50 text-sm mt-3">実際のコンテンツをご覧ください</p>
          </div>

          {/* YouTube Videos */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold">YouTube</h3>
              <a
                href="https://www.youtube.com/@yotaro_japantravel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-xs font-semibold transition-colors flex items-center gap-1"
              >
                チャンネルを見る
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {["3rrf07rURaw","dm77BEaqwR0","QLmSaebdXaA","YhJn6Xzn1Es"].map(videoId => (
                <div key={videoId} className="section-card rounded-xl overflow-hidden card-hover">
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      title={`YouTube video ${videoId}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TikTok & Instagram Links */}
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="https://www.tiktok.com/@yotaro_education"
              target="_blank"
              rel="noopener noreferrer"
              className="section-card rounded-2xl p-6 card-hover flex items-center gap-5 group"
            >
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.7a8.19 8.19 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/>
                </svg>
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1">TikTok</div>
                <div className="text-white font-bold">@yotaro_education</div>
                <div className="text-white/40 text-xs mt-1">最新動画を見る</div>
              </div>
              <svg className="ml-auto text-white/30 group-hover:text-white/60 transition-colors" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/yotaro_education/"
              target="_blank"
              rel="noopener noreferrer"
              className="section-card rounded-2xl p-6 card-hover flex items-center gap-5 group"
            >
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none"/>
                </svg>
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1">Instagram</div>
                <div className="text-white font-bold">@yotaro_education</div>
                <div className="text-white/40 text-xs mt-1">プロフィールを見る</div>
              </div>
              <svg className="ml-auto text-white/30 group-hover:text-white/60 transition-colors" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="bg-[#080c14] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Case Studies</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4">
              <span className="gradient-text">実績</span>
            </h2>
            <p className="text-white/50 text-sm mt-3">支援企業の成果</p>
          </div>
          <div className="flex flex-col gap-6">
            {[
              {
                tag:"Approach A — PR",
                tagColor:"bg-blue-600/20 text-blue-400 border border-blue-500/30",
                title:"公共交通系 福利厚生サービス",
                challenge:"サービスの認知度が低く、法人契約の獲得に苦戦。ターゲット層への効率的なリーチ手段が不足していた。",
                strategy:"「よーたろch」PRプラン（10本）を実施。交通系コンテンツの文脈でサービスを自然に紹介し、複数回露出による接触頻度の最大化を図った。",
                point:"経営者・役員層の視聴者が多いチャンネル特性を活かし、BtoBリードに直結させた。",
                results:[
                  {label:"サービス加入数",value:"400名",sub:"認知から加入へ"},
                  {label:"法人契約獲得",value:"3社",sub:"BtoB成約"},
                ]
              },
              {
                tag:"Approach A — PR",
                tagColor:"bg-blue-600/20 text-blue-400 border border-blue-500/30",
                title:"翻訳機能イヤホン（単価5万円）",
                challenge:"高価格帯の商材で、機能・メリットの伝達が難しくWeb広告だけでは購入ハードルが高かった。",
                strategy:"PRプラン単発。実際の使用シーンを動画で紹介し、「あると便利」な場面を具体的に訴求して購入の納得感を醸成した。",
                point:"1本の動画投稿で即座に購買行動を創出。高単価でも信頼があれば購入される、という実証データ。",
                results:[
                  {label:"推定売上高",value:"85万円超",sub:"1回投稿で達成"},
                  {label:"購入者数",value:"17名",sub:"CVR向上"},
                ]
              },
              {
                tag:"Approach B — Coaching",
                tagColor:"bg-emerald-600/20 text-emerald-400 border border-emerald-500/30",
                title:"金融系の会社様",
                challenge:"Instagram単一での集客に限界を感じており、新規顧客層へのアプローチが課題だった。",
                strategy:"経営者ブランディングを導入。TikTok・YouTubeで週2回投稿を1年間継続し、経営者の知見を活かしたコンテンツを展開した。",
                point:"ショート動画（認知）×長尺動画（信頼構築）の組み合わせで視聴者を濃いファンへと転換。",
                results:[
                  {label:"問い合わせ数",value:"7倍以上",sub:"前年比"},
                  {label:"登録者数",value:"2万人",sub:"ファン獲得"},
                  {label:"総再生回数",value:"1,000万回",sub:""},
                ]
              },
              {
                tag:"Approach B — Coaching",
                tagColor:"bg-emerald-600/20 text-emerald-400 border border-emerald-500/30",
                title:"ベビーシッター資格講座様",
                challenge:"ネット集客が伸び悩み、社内講師の育成もうまく機能せず、品質の担保と継続的な運用が困難だった。",
                strategy:"チームコーチングを導入。5名の発信者を対象に週5本の台本作成・動画編集の添削を実施し、組織全体の発信品質を引き上げた。",
                point:"統一感のあるブランドメッセージを複数人で発信できる体制を構築し、スケールする集客を実現。",
                results:[
                  {label:"問い合わせ数",value:"2.5倍",sub:"3ヶ月で達成"},
                  {label:"月間売上増加",value:"1,000万円",sub:""},
                ]
              },
            ].map((cs, idx) => (
              <div key={idx} className="section-card rounded-2xl overflow-hidden card-hover">
                <div className="p-6 border-b border-white/5">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${cs.tagColor}`}>{cs.tag}</span>
                  <h3 className="text-white font-bold text-xl mt-3">{cs.title}</h3>
                </div>
                <div className="p-6 grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-4">
                    {[
                      {label:"課題", text:cs.challenge, color:"text-red-400", bg:"bg-red-950/30 border-red-500/20"},
                      {label:"施策", text:cs.strategy, color:"text-blue-400", bg:"bg-blue-950/30 border-blue-500/20"},
                      {label:"ポイント", text:cs.point, color:"text-white/50", bg:"border-white/10"},
                    ].map(item => (
                      <div key={item.label} className={`border rounded-xl p-4 ${item.bg}`}>
                        <div className={`${item.color} text-xs font-bold mb-2`}>{item.label}</div>
                        <p className="text-white/70 text-sm leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#0d1520] rounded-xl p-5 border border-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white/50 text-xs font-bold">IMPACT & RESULTS</span>
                      <span className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded">SUCCESS</span>
                    </div>
                    <div className="flex flex-col gap-4">
                      {cs.results.map((r, i) => (
                        <div key={i} className="border border-white/5 rounded-lg p-4 text-center">
                          <div className="text-white/50 text-xs mb-1">{r.label}</div>
                          <div className="text-white font-black text-3xl">{r.value}</div>
                          {r.sub && <div className="text-blue-400 text-xs mt-1">{r.sub}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-[#050810] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Pricing</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4">プラン・料金</h2>
          </div>

          {/* Approach A */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-bold px-3 py-1.5 rounded-full">Approach A</span>
              <h3 className="text-white font-bold text-lg">よーたろch PRプラン</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="section-card rounded-2xl p-8 card-hover">
                <h4 className="text-white font-bold text-lg text-center mb-2">単発PRプラン</h4>
                <div className="text-center mb-6">
                  <span className="text-5xl font-black text-white">25</span>
                  <span className="text-white/60 text-lg">万円</span>
                  <span className="text-white/40 text-sm ml-1">（税別）/1本</span>
                </div>
                <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl py-3 text-center text-blue-400 text-sm font-bold mb-6">
                  10万回再生保証
                </div>
                <div className="flex flex-col gap-3 mb-6">
                  {["コストを抑えた確実なリーチ獲得","企画〜投稿まで最短2週間"].map(item => (
                    <div key={item} className="flex items-center gap-2 text-white/60 text-xs">
                      <span className="text-blue-400"><CheckIcon /></span>{item}
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white/30 text-xs text-center mb-3">含まれる内容</p>
                  <div className="flex justify-around text-white/50 text-xs">
                    {["企画","撮影","編集","投稿","報告"].map(i => <span key={i}>{i}</span>)}
                  </div>
                </div>
              </div>
              <div className="bg-blue-950/30 border-2 border-blue-500/40 rounded-2xl p-8 card-hover relative" style={{boxShadow:"0 0 30px rgba(59,130,246,0.12)"}}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">RECOMMENDED</div>
                <h4 className="text-white font-bold text-lg text-center mb-2">6回パッケージ</h4>
                <div className="text-center mb-6">
                  <span className="text-5xl font-black text-white">100</span>
                  <span className="text-white/60 text-lg">万円</span>
                  <span className="text-white/40 text-sm ml-1">（税別）/計6本</span>
                </div>
                <div className="bg-blue-600/20 border border-blue-500/30 rounded-xl py-3 text-center text-blue-300 text-sm font-bold mb-6">
                  合計60万回再生保証
                </div>
                <div className="flex flex-col gap-3 mb-6">
                  {[
                    "複数回接触で認知から興味関心へ転換",
                    "単発6回分（150万円）より50万円お得",
                    "キャンペーン期間に合わせた展開が可能",
                  ].map(item => (
                    <div key={item} className="flex items-center gap-2 text-white/70 text-xs">
                      <span className="text-blue-400"><CheckIcon /></span>{item}
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white/30 text-xs text-center mb-3">含まれる内容（全6回分）</p>
                  <div className="flex justify-around text-white/60 text-xs">
                    {["企画","撮影","編集","投稿","報告"].map(i => <span key={i}>{i}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Approach B */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-full">Approach B</span>
              <h3 className="text-white font-bold text-lg">コーチング &amp; 戦略支援</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="section-card rounded-2xl p-8 card-hover">
                <h4 className="text-white font-bold text-lg text-center mb-2">Standard</h4>
                <div className="text-center mb-6">
                  <span className="text-5xl font-black text-white">100</span>
                  <span className="text-white/60 text-lg">万円</span>
                  <span className="text-white/40 text-sm ml-1">（税別）/月</span>
                </div>
                <div className="bg-emerald-600/10 border border-emerald-500/20 rounded-xl py-3 text-center text-emerald-400 text-sm font-bold mb-6">
                  週4本の投稿添削
                </div>
                <div className="flex flex-col gap-3 mb-6">
                  {["週1回 定例会議（進捗確認＋ネクストアクション）","競合分析・トレンド共有・企画提案"].map(item => (
                    <div key={item} className="flex items-center gap-2 text-white/60 text-xs">
                      <span className="text-emerald-400"><CheckIcon /></span>{item}
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="grid grid-cols-2 gap-2">
                    {["台本添削","編集指導","育成","分析"].map(item => (
                      <div key={item} className="border border-white/10 rounded-lg py-2 text-center text-white/50 text-xs">{item}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-emerald-950/25 border-2 border-emerald-500/40 rounded-2xl p-8 card-hover relative" style={{boxShadow:"0 0 30px rgba(16,185,129,0.08)"}}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">RECOMMENDED</div>
                <h4 className="text-white font-bold text-lg text-center mb-2">Premium</h4>
                <div className="text-center mb-6">
                  <span className="text-5xl font-black text-white">150</span>
                  <span className="text-white/60 text-lg">万円</span>
                  <span className="text-white/40 text-sm ml-1">（税別）/月</span>
                </div>
                <div className="bg-emerald-600/20 border border-emerald-500/30 rounded-xl py-3 text-center text-emerald-300 text-sm font-bold mb-6">
                  週7本（毎日）の投稿添削
                </div>
                <div className="flex flex-col gap-3 mb-6">
                  {[
                    "週2回 戦略会議（PDCAを高速回転）",
                    "競合分析強化・事業開発まで踏み込んだ提案",
                    "複数メンバー対応でチーム全体を底上げ",
                  ].map(item => (
                    <div key={item} className="flex items-center gap-2 text-white/70 text-xs">
                      <span className="text-emerald-400"><CheckIcon /></span>{item}
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="grid grid-cols-2 gap-2">
                    {["台本添削","編集指導","育成","分析"].map(item => (
                      <div key={item} className="border border-emerald-500/20 rounded-lg py-2 text-center text-emerald-300/70 text-xs">{item}</div>
                    ))}
                    <div className="col-span-2 border border-emerald-500/20 rounded-lg py-2 text-center text-emerald-300/70 text-xs">事業開発支援</div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-white/30 text-xs text-center mt-4">企業の課題・体制に合わせてカスタマイズ可能です。</p>
          </div>
        </div>
      </section>

      {/* Support & Flow */}
      <section className="bg-[#080c14] py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">Full Support</span>
            <h2 className="text-2xl font-black text-white mt-3 mb-8">導入後も伴走します</h2>
            <div className="flex flex-col gap-4">
              {[
                {
                  num:"01", title:"定期レポーティング",
                  desc:"月次で詳細なパフォーマンスレポートを提出。数字だけでなく「なぜ伸びたか」「次はどうするか」の分析も含めて共有します。"
                },
                {
                  num:"02", title:"戦略会議",
                  desc:"週次または月次で定例会議を実施。経営視点と現場視点の双方から次月のアクションプランを合意します。"
                },
                {
                  num:"03", title:"継続的な改善サイクル",
                  desc:"アルゴリズムの変動や市場の変化に合わせてPDCAを高速回転。施策は納品で終わりではありません。"
                },
              ].map(item => (
                <div key={item.num} className="flex gap-5 section-card rounded-xl p-5 card-hover">
                  <div className="w-10 h-10 rounded-full bg-emerald-600/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-black text-xs shrink-0">
                    {item.num}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                    <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-l-2 border-emerald-500/30 pl-4 text-white/40 text-xs leading-relaxed">
              「納品して終わり」ではなく、貴社の事業成長にコミットするパートナーです。
            </div>
          </div>

          <div>
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Flow</span>
            <h2 className="text-2xl font-black text-white mt-3 mb-8">導入の流れ</h2>
            <div className="flex flex-col gap-0">
              {[
                {num:1, title:"ヒアリング", desc:"現状課題・目標・ターゲット層を詳細にヒアリングし、最適なSNS戦略の方向性を決定します。"},
                {num:2, title:"台本制作・企画立案", desc:"プロによる構成台本を作成。視聴者の興味を引き、貴社の強みが伝わるストーリーを設計します。"},
                {num:3, title:"撮影・編集", desc:"高品質な機材での撮影とトレンドを押さえた編集を実施。視覚的に魅力的なコンテンツを制作します。"},
                {num:4, title:"投稿・分析・改善", desc:"最適なタイミングで投稿し、データを詳細に分析。PDCAを回しながら継続的にパフォーマンスを改善します。"},
              ].map((step, idx, arr) => (
                <div key={step.num} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 font-black text-sm shrink-0">
                      {step.num}
                    </div>
                    {idx < arr.length - 1 && <div className="w-px flex-1 bg-white/8 my-1 min-h-[20px]" />}
                  </div>
                  <div className={`pb-6 ${idx < arr.length - 1 ? "border-b border-white/5" : ""} w-full pt-1`}>
                    <h4 className="text-white font-bold text-sm mb-1">{step.title}</h4>
                    <p className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-[#050810] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Team</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4">チームメンバー</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                role:"代表取締役 CEO", badge:"CEO",
                name:"松永 陽太郎",
                photo:"/matsunaga.png",
                borderColor:"border-t-blue-500",
                items:[
                  "YouTuber兼経営者として総フォロワー数60万人を誇るインフルエンサー",
                  "TikTok・YouTube・Instagramの全方位でアルゴリズムを熟知",
                  "実体験に基づく再現性の高いSNSマーケティングのプロフェッショナル",
                ]
              },
              {
                role:"専務取締役 COO", badge:"COO",
                name:"小宮 暢朗",
                photo:"/komiya.png",
                borderColor:"border-t-emerald-500",
                items:[
                  "新規事業立ち上げに特化した事業開発のスペシャリスト",
                  "累計20社以上の日本トップクラスの大手企業にて新規事業開発を支援",
                  "ENEOSや旭化成との新会社設立プロジェクトを牽引",
                ]
              },
              {
                role:"取締役 CTO", badge:"CTO",
                name:"保科 文人",
                photo:null,
                borderColor:"border-t-purple-500",
                items:[
                  "エンジニアリングとクリエイティブを兼ね備えた技術責任者",
                  "幅広い動画ジャンルに対応し、高品質かつ即日納品を実現する圧倒的な編集力",
                  "大学院卒の博識なバックグラウンドを持ち、論理的な思考で業務を推進",
                ]
              },
            ].map(member => (
              <div key={member.name} className={`section-card rounded-2xl overflow-hidden card-hover border-t-2 ${member.borderColor}`}>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/40 text-xs">{member.role}</span>
                    {member.badge && (
                      <span className="bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-bold px-2 py-0.5 rounded">{member.badge}</span>
                    )}
                  </div>
                  <div className="w-20 h-20 rounded-full overflow-hidden border border-white/10 mb-4 bg-white/5">
                    {member.photo ? (
                      <Image src={member.photo} alt={member.name} width={80} height={80} className="w-full h-full object-cover object-top" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/30 text-2xl font-black">
                        {member.name[0]}
                      </div>
                    )}
                  </div>
                  <h3 className="text-white font-black text-xl mb-4">{member.name}</h3>
                  <div className="flex flex-col gap-2">
                    {member.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-white/55 text-xs leading-relaxed">
                        <span className="text-blue-400 shrink-0"><CheckIcon /></span>{item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 section-card rounded-2xl p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="shrink-0">
                <div className="text-white/40 text-xs tracking-widest uppercase mb-2">Company Profile</div>
                <h3 className="text-white font-black text-2xl">Forever Amusement<br/>株式会社</h3>
              </div>
              <div className="flex-1 grid sm:grid-cols-3 gap-4">
                {[
                  {title:"確かな実績", desc:"10社以上のSNS運用を成功へ導いた再現性の高いノウハウ"},
                  {title:"代表直下のサポート", desc:"総フォロワー60万人を持つ代表が戦略から実行まで直接コミット"},
                  {title:"トレンドドリブン", desc:"最新のSNSトレンドを即座に活用した手法で成果を最大化"},
                ].map(item => (
                  <div key={item.title} className="border-l-2 border-white/10 pl-4">
                    <div className="text-white font-bold text-sm mb-1">{item.title}</div>
                    <div className="text-white/50 text-xs leading-relaxed">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="hero-bg dot-pattern py-32 px-6 text-center">
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="w-24 h-24 relative mx-auto mb-8">
            <Image src="/logo.png" alt="Forever Amusement" fill className="object-contain" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            まずはお気軽に<br/>ご相談ください
          </h2>
          <p className="text-white/60 text-base mb-4">貴社の課題に合わせて最適なプランをご提案します。</p>
          <p className="text-white/40 text-sm mb-12 italic">すべての大人に、ワクワクを。</p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <a
              href="https://forms.gle/j3naS6XRRQs3dmZ49"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-5 rounded-2xl transition-all hover:scale-105 flex flex-col items-center gap-2"
            >
              <span className="text-xs font-normal opacity-70 uppercase tracking-widest">Approach A</span>
              <span>PR・広告動画について相談</span>
            </a>
            <a
              href="https://forms.gle/RFrESTLdigKc9PQp6"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-5 rounded-2xl transition-all hover:scale-105 flex flex-col items-center gap-2"
            >
              <span className="text-xs font-normal opacity-70 uppercase tracking-widest">Approach B</span>
              <span>SNS運用・戦略について相談</span>
            </a>
          </div>

          <div className="section-card rounded-2xl p-6 max-w-sm mx-auto">
            <div className="text-white/40 text-xs mb-2">メールでのお問い合わせ</div>
            <a
              href="mailto:yotaro.matsunaga@foreveramusement.com"
              className="text-blue-400 hover:text-blue-300 font-medium text-sm break-all transition-colors"
            >
              yotaro.matsunaga@foreveramusement.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050810] border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 relative">
              <Image src="/logo.png" alt="Forever Amusement" fill className="object-contain" />
            </div>
            <span className="text-white/50 text-sm font-black tracking-widest">FOREVER AMUSEMENT</span>
          </div>
          <p className="text-white/25 text-xs">© 2025 Forever Amusement 株式会社. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
