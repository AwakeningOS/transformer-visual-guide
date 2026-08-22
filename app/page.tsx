"use client";

import {useEffect, useState, type CSSProperties, type KeyboardEvent, type ReactNode} from "react";

const spikeLengths = [5, 9, 3, 7, 11, 4, 8, 6, 10, 3, 8, 5, 12, 4, 9, 6, 8, 3];

function SpikyBall({gradient, scale = 1, variant = 0}: {gradient: string; scale?: number; variant?: number}) {
  const radius = 11;
  const point = (distance: number, degrees: number) => {
    const radians = degrees * Math.PI / 180;
    return `${(Math.cos(radians) * distance).toFixed(2)},${(Math.sin(radians) * distance).toFixed(2)}`;
  };

  return (
    <g className="spiky-ball" transform={`scale(${scale}) rotate(${variant * 7})`}>
      {spikeLengths.map((length, i) => {
        const angle = i * (360 / spikeLengths.length);
        return <polygon key={i} points={`${point(radius - 1, angle - 6)} ${point(radius + length, angle)} ${point(radius - 1, angle + 6)}`}/>;
      })}
      <circle r={radius + .5} fill={`url(#${gradient})`} className="spiky-core"/>
      <circle cx="-4" cy="-4" r="3" className="glint"/>
    </g>
  );
}

function StateCluster({gradient, scale = 1}: {gradient: string; scale?: number}) {
  const states = [
    {x: -26, y: -12}, {x: 0, y: -15}, {x: 26, y: -12},
    {x: -13, y: 14}, {x: 14, y: 14},
  ];

  return (
    <g className="state-cluster">
      {states.map((state, i) => <g key={i} transform={`translate(${state.x * scale} ${state.y * scale})`}><SpikyBall gradient={gradient} scale={scale} variant={i}/></g>)}
    </g>
  );
}

function LessonBall({tone = "blue", label}: {tone?: "blue" | "pink" | "steel"; label?: string}) {
  const gradient = `lesson-${tone}`;
  return (
    <span className="lesson-ball-wrap" aria-hidden="true">
      <svg viewBox="-30 -30 60 60" className="lesson-ball">
        <defs><linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff"/><stop offset=".42" stopColor={tone === "pink" ? "#f39abb" : tone === "blue" ? "#9fc0fa" : "#b7c2d2"}/><stop offset="1" stopColor={tone === "pink" ? "#b8275b" : tone === "blue" ? "#245fc2" : "#334b65"}/></linearGradient></defs>
        <SpikyBall gradient={gradient} scale={1.05}/>
      </svg>
      {label && <span>{label}</span>}
    </span>
  );
}

function AttentionLesson() {
  return (
    <div className="deep-lesson attention-lesson">
      <p className="lesson-lead">他のトークン状態を参照して、現在のトークンに追加する更新量 <b>A</b> を作る。</p>
      <section className="lesson-panel interaction-panel">
        <div className="lesson-heading"><span>01</span><div><h4>重要な相手から、重み付きで情報を集める</h4><p>ここでは「食べる」の状態を更新する場合を見ます。</p></div></div>
        <div className="attention-network">
          <div className="source-tokens">
            <div><LessonBall label="猫"/><span className="weight-chip strong">0.40</span></div>
            <div><LessonBall label="が"/><span className="weight-chip faint">0.08</span></div>
            <div><LessonBall label="魚"/><span className="weight-chip strongest">0.44</span></div>
            <div><LessonBall label="を"/><span className="weight-chip faint">0.08</span></div>
          </div>
          <svg className="attention-links" viewBox="0 0 330 250" preserveAspectRatio="none" aria-hidden="true"><path d="M8 25 C135 25 170 120 322 125" className="link-strong"/><path d="M8 92 C140 92 180 120 322 125" className="link-faint"/><path d="M8 158 C140 158 180 128 322 125" className="link-strongest"/><path d="M8 225 C135 225 170 130 322 125" className="link-faint"/></svg>
          <div className="target-token"><span className="target-caption">現在のトークン</span><LessonBall tone="blue" label="食べる"/></div>
        </div>
        <p className="lesson-note">Attentionは全トークンを同じ強さで混ぜません。現在のトークンに必要な相手ほど、大きな重みで情報を受け取ります。図の数値は説明用の例です。</p>
      </section>
      <section className="lesson-panel">
        <div className="lesson-heading"><span>02</span><div><h4>5個すべての鉄球から、Q・K・Vを同時に作る</h4><p>Q・K・Vは鉄球が常に内蔵している部品ではありません。Attentionへ入った瞬間、その時点のトゲを3通りに読み取って作ります。</p></div></div>
        <div className="all-qkv-table">
          {(["猫", "が", "魚", "を", "食べる"] as const).map((token) => (
            <div key={token} className={token === "食べる" ? "focus-row" : ""}>
              <LessonBall tone={token === "食べる" ? "blue" : "steel"} label={token}/>
              <i>→</i>
              <span className="q-face"><b>Q</b><small>{token}</small></span>
              <span className="k-face"><b>K</b><small>{token}</small></span>
              <span className="v-face"><b>V</b><small>{token}</small></span>
            </div>
          ))}
        </div>
        <div className="qkv-meaning-row"><span><b>Q</b> 自分は何を探す？</span><span><b>K</b> 自分はどう検索される？</span><span><b>V</b> 選ばれたら何を渡す？</span></div>
        <p className="lesson-note">つまり、すべての鉄球がAttentionの瞬間だけ「探す顔Q」「検索される顔K」「渡す顔V」の3つの顔を同時に持ちます。</p>
      </section>
      <section className="lesson-panel">
        <div className="lesson-heading"><span>03</span><div><h4>「食べる」のQで全員のKを調べ、対応するVを受け取る</h4><p>ここでは「食べる」の鉄球を更新する1回分だけ取り出して見ます。</p></div></div>
        <div className="qkv-lookup-flow">
          <div className="query-source"><LessonBall tone="blue" label="食べる"/><i>から作った</i><span className="q-face large"><b>Q</b><small>食べる</small></span><p>「自分に必要な情報はどれ？」</p></div>
          <div className="lookup-arrow">照合する<br/>→</div>
          <div className="key-shelf"><b>全鉄球のK</b><div><span>K<small>猫</small></span><span>K<small>が</small></span><span className="selected-key">K<small>魚</small><em>強く一致</em></span><span>K<small>を</small></span><span>K<small>食べる</small></span></div></div>
          <div className="value-pick"><span className="down-arrow">↓ 対応するVを読む</span><div><span className="v-face large"><b>V</b><small>魚</small></span><i>魚の鉄球が渡す情報</i></div></div>
          <div className="mix-result"><div className="value-stack"><span>V<small>猫</small></span><span className="strong-value">V<small>魚</small></span><span>V<small>ほか</small></span></div><b>重み付きで<br/>ひとまとめ</b><i>→</i><LessonBall tone="blue" label="更新情報 A"/></div>
        </div>
        <p className="lesson-note">魚だけを完全に選ぶわけではありません。全員のVを少しずつ混ぜますが、Kとの相性が高かった鉄球のVほど強く入ります。</p>
        <div className="causal-note">
          <div><b>学習時でも、自分より右側は見せない</b><p>学習では5トークン全部を最初から並べて一度に計算します。そのとき各鉄球が、正解になる右側の文字を先読みしないようにします。</p></div>
          <div className="causal-rows" aria-label="各トークンが参照できる範囲">
            <span><b>猫</b><i>→</i><em>猫</em></span>
            <span><b>が</b><i>→</i><em>猫　が</em></span>
            <span><b>魚</b><i>→</i><em>猫　が　魚</em></span>
            <span><b>を</b><i>→</i><em>猫　が　魚　を</em></span>
            <span><b>食べる</b><i>→</i><em>猫　が　魚　を　食べる</em></span>
          </div>
          <small>生成中、まだ右側のトークンが存在しない場合には、そもそも隠す対象はありません。</small>
        </div>
      </section>
      <section className="lesson-panel multihead-panel">
        <div className="lesson-heading"><span>04</span><div><h4>1種類ではなく、複数種類のQ・K・Vで同時に関係を測る</h4><p>1組のQ・K・Vだけでは、トークン同士を1種類の座標系からしか比べられません。そこで同じ鉄球から、見方の異なるQ・K・Vを複数組作ります。</p></div></div>
        <div className="multihead-contrast">
          <div className="single-head-view"><span>1組だけ</span><LessonBall tone="steel" label="食べる"/><div><b>Q / K / V</b><small>1種類の見方</small></div></div>
          <i>→</i>
          <div className="many-head-view">
            <span>Multi-Head</span>
            <article><b>Head 1</b><em>Q₁ / K₁ / V₁</em><p>例：誰が食べる？ → 猫との関係</p></article>
            <article><b>Head 2</b><em>Q₂ / K₂ / V₂</em><p>例：何を食べる？ → 魚との関係</p></article>
            <article><b>Head 3</b><em>Q₃ / K₃ / V₃</em><p>例：文法上どこと結びつく？</p></article>
          </div>
        </div>
        <div className="multihead-result"><span>各headが別々に集めた情報</span><b>→</b><strong>最後に1つへまとめる</strong><b>→</b><span>Attentionの調査結果</span></div>
        <p className="lesson-note">「Head 1は必ず主体担当」のように、役割が最初から決められているわけではありません。学習の結果として、各headが異なる関係を拾いやすい見方を身につけます。</p>
      </section>
      <section className="lesson-panel residual-panel">
        <div className="lesson-heading"><span>05</span><div><h4>調べた結果を、元の鉄球への修正量にする</h4><p>Multi-Headで集めた情報は、すぐ新しい鉄球になるのではありません。「元のトゲをどの方向へ、どれだけ変えるか」という修正量Aになります。</p></div></div>
        <div className="residual-transform">
          <div className="state-before"><LessonBall tone="steel" label="現在の鉄球 H"/><p>まだ文脈情報を<br/>足す前の状態</p></div>
          <div className="correction-card"><span>Attentionの結果</span><b>修正量 A</b><p>主体は「猫」らしい<br/>対象は「魚」らしい<br/>このトゲを強める</p></div>
          <div className="apply-correction"><i>→</i><b>トゲを修正</b><i>→</i></div>
          <div className="state-after"><LessonBall tone="blue" label="新しい鉄球 H′"/><p>関係情報が反映された<br/>「食べる」の状態</p></div>
        </div>
        <div className="residual-equation"><span>元の状態</span><b>H</b><i>＋</i><span>修正量</span><b>A</b><i>＝</i><span>文脈反映後</span><b>H′</b></div>
        <p className="metaphor-line"><b>重要：</b>Aは別の鉄球ではありません。Attentionが作るのは、現在の鉄球を丸ごと交換するものではなく、その鉄球のトゲへ加える差分です。</p>
      </section>
      <details className="math-details"><summary>実際の数式も見る</summary><div className="formula-stack"><div>Q = XW<sub>Q</sub>　 K = XW<sub>K</sub>　 V = XW<sub>V</sub></div><span>QとKを照合して、誰をどれだけ見るか決める</span><div>P = softmax((QKᵀ + M) / √d<sub>k</sub>)</div><span>Pの割合でVを混ぜ、各headをまとめる</span><div>A = Concat(head₁, …, head<sub>m</sub>)W<sub>O</sub></div></div><p>Mは未来を見ないための遮蔽です。RoPEはトークン同士の位置関係をQとKへ加える仕組みです。</p></details>
    </div>
  );
}

function FfnLesson() {
  return (
    <div className="deep-lesson ffn-lesson">
      <p className="lesson-lead">Attention後の鉄球を大量の学習済み検査器で読み、その鉄球に現れている特徴に合わせて修正量 <b>F</b> を作る。</p>
      <section className="lesson-panel">
        <div className="lesson-heading"><span>01</span><div><h4>まず鉄球全体の大きさを整える</h4><p>Attention後の各鉄球H′をRMSNormへ通します。トゲ同士の相対的なパターンを残しながら、検査しやすい大きさへ揃えます。</p></div></div>
        <div className="ffn-input-flow"><LessonBall tone="steel" label="Attention後 H′"/><i>→</i><div><b>RMSNorm</b><span>トゲ全体の大きさを整える</span></div><i>→</i><LessonBall tone="pink" label="検査する状態 x"/></div>
      </section>
      <section className="lesson-panel detector-panel">
        <div className="lesson-heading"><span>02</span><div><h4>同じ鉄球を、WgとWuの検査器群で同時に読む</h4><p>どちらも大量の学習済み検査方向を持ちます。どのトゲの組み合わせへ反応するかは、事前学習で獲得されます。</p></div></div>
        <div className="detector-source"><LessonBall tone="pink" label="同じ鉄球 x"/><span>同時に調べる</span></div>
        <div className="detector-banks">
          <article className="gate-bank"><header><b>W<sub>g</sub> の検査器群</b><span>「どれを使う？」</span></header><div className="detector-bars"><p><span>検査器 1</span><i style={{"--level":"88%"} as CSSProperties}/><em>強</em></p><p><span>検査器 2</span><i style={{"--level":"18%"} as CSSProperties}/><em>弱</em></p><p><span>検査器 3</span><i style={{"--level":"58%"} as CSSProperties}/><em>中</em></p><p><span>検査器 4</span><i style={{"--level":"4%"} as CSSProperties}/><em>ほぼ0</em></p></div><footer>SiLUを通して<br/><b>各材料を使う強さ g</b>にする</footer></article>
          <article className="material-bank"><header><b>W<sub>u</sub> の検査器群</b><span>「何を使う？」</span></header><div className="detector-bars"><p><span>材料 1</span><i style={{"--level":"74%"} as CSSProperties}/><em>大</em></p><p><span>材料 2</span><i style={{"--level":"91%"} as CSSProperties}/><em>大</em></p><p><span>材料 3</span><i style={{"--level":"25%"} as CSSProperties}/><em>小</em></p><p><span>材料 4</span><i style={{"--level":"55%"} as CSSProperties}/><em>中</em></p></div><footer>鉄球から<br/><b>実際に使う材料 u</b>を取り出す</footer></article>
        </div>
        <div className="silu-explainer">
          <header className="silu-intro">
            <span>SiLUとは？</span>
            <h5>W<sub>g</sub>の生の反応を、特徴を実際に使う強さへ変える関数</h5>
            <p>W<sub>g</sub>の検査結果は、そのままでは −3、−1、0、1、3…のような数値です。SiLUが、その反応をどれくらい通すか調整します。</p>
          </header>
          <div className="silu-simple-flow" aria-label="Wgの反応から特徴を通す強さまでの流れ">
            <span><small>検査器</small><b>W<sub>g</sub>の反応</b></span><i>→</i><strong><small>なめらかなバルブ</small>SiLU</strong><i>→</i><span><small>調整後</small><b>特徴を使う強さ</b></span>
          </div>
          <div className="silu-behavior">
            <span><b>強い反応</b><small>強く通す</small></span>
            <span><b>弱い反応</b><small>かなり弱める</small></span>
            <span><b>境目</b><small>急に切らず、なめらかに変える</small></span>
          </div>
          <div className="silu-metaphor">
            <div className="silu-spike">✹</div><i>→</i><div className="silu-valve"><span>SiLU</span></div><i>→</i><div className="silu-spike active">✹</div>
            <p><b>鉄球でいうと：</b> W<sub>g</sub>が「このトゲは重要そう」と反応し、SiLUがバルブをなめらかに開閉して、その特徴をどれくらい使うか決めます。完全なON／OFFではありません。</p>
          </div>
          <div className="silu-formula">
            <div><small>式</small><b>SiLU(x) = x × σ(x)</b><p>σ(x)は、0〜1の「通す割合」を作る部分です。元の反応 x に、その割合を掛けます。</p></div>
            <div className="silu-examples"><span><b>−3</b><i>→</i><strong>−0.14</strong><small>符号を残したまま、強く抑えられる</small></span><span><b>0</b><i>→</i><strong>0</strong><small>通らない</small></span><span><b>1</b><i>→</i><strong>0.73</strong><small>少し弱めて通る</small></span><span><b>3</b><i>→</i><strong>2.86</strong><small>ほぼそのまま通る</small></span></div>
          </div>
          <footer><b>ひとことで：</b> SiLU = W<sub>g</sub>の検査結果を、なめらかな使用量に変える関数</footer>
        </div>
        <p className="lesson-note">中間次元が4,096なら、図の4本ではなく、おおよそ4,096方向を一斉に調べるイメージです。</p>
      </section>
      <section className="lesson-panel selection-panel">
        <div className="lesson-heading"><span>03</span><div><h4>材料uに、今回使う強さgを掛ける</h4><p>材料が大きくてもgateがほぼ0なら使いません。材料と使用度の両方が大きい特徴だけが強く残ります。</p></div></div>
        <div className="feature-table" role="table" aria-label="SwiGLUの特徴選択例"><div className="feature-head"><b>内部特徴</b><b>材料 u</b><b>使用度 g</b><b>結果 z</b></div><div><span>特徴 1</span><span>大</span><span className="low">ほぼ0</span><strong className="low">ほぼ使わない</strong></div><div><span>特徴 2</span><span>大</span><span className="high">大</span><strong className="high">強く使う</strong></div><div><span>特徴 3</span><span>小</span><span className="high">大</span><strong>少し使う</strong></div><div><span>特徴 4</span><span>中</span><span>中</span><strong>中くらい使う</strong></div></div>
        <div className="selection-summary"><span>材料 u</span><b>×</b><span>使用度 g</span><b>＝</b><strong>今回選ばれた内部特徴 z</strong></div>
      </section>
      <section className="lesson-panel ffn-output-panel">
        <div className="lesson-heading"><span>04</span><div><h4>選ばれた特徴から、鉄球の修正量Fを作る</h4><p>Wdが、残った大量の内部特徴を「どのトゲを伸ばし、どのトゲを弱めるか」という元のhidden sizeの修正量へまとめます。</p></div></div>
        <div className="ffn-output-flow"><div className="selected-features"><span>選ばれた特徴 z</span><i/><i/><i/><i/></div><b>→</b><div className="wd-card"><span>W<sub>d</sub></span><small>修正方向へまとめる</small></div><b>→</b><div className="f-card"><strong>修正量 F</strong><p>このトゲを伸ばす<br/>このトゲを弱める</p></div></div>
        <div className="ffn-residual-flow"><LessonBall tone="steel" label="現在の鉄球 H′"/><i>→</i><div><b>修正量Fを<br/>トゲへ適用</b><span>Fは別の鉄球ではない</span></div><i>→</i><LessonBall tone="pink" label="FFN後 H″"/></div>
        <div className="residual-equation pink-equation"><span>元の状態</span><b>H′</b><i>＋</i><span>修正量</span><b>F</b><i>＝</i><span>変形後</span><b>H″</b></div>
      </section>
      <section className="lesson-panel comparison-panel"><div className="lesson-heading compact"><span>05</span><div><h4>Attentionとの違い</h4></div></div><div className="comparison-table" role="table" aria-label="AttentionとFFNの比較"><div className="comparison-head"><b>Attention</b><b>FFN</b></div><div><span>他のトークンを参照する</span><span>各トークンを1個ずつ検査する</span></div><div><span>トークン間の関係を集める</span><span>現在の鉄球にある特徴を選ぶ</span></div><div><span>関係に基づく修正量 A</span><span>特徴に基づく修正量 F</span></div></div><p className="metaphor-line"><b>鉄球でいうと：</b>Attentionは周囲の鉄球との関係を調べます。FFNは、その結果を受けた各鉄球自身のトゲを大量の検査器で読み、状態に合う変形経路を選びます。</p></section>
      <details className="math-details ffn-math"><summary>実際の数式も見る</summary><div className="formula-stack pink-formulas"><div>x = RMSNorm(H′)</div><div>g = SiLU(W<sub>g</sub>x)　　u = W<sub>u</sub>x</div><div>z = g ⊙ u　　F = W<sub>d</sub>z</div><div>H″ = H′ + F</div></div></details>
    </div>
  );
}

type PopupKey = "input" | "tokenizer" | "tokenIds" | "embedding" | "h0" | "attention" | "ffn" | "hl" | "lastPosition" | "finalNorm" | "sharedEmbedding" | "lmHead" | "logits" | "softmax" | "probabilities" | "sampling" | "nextTokenId" | "decode" | "outputString";
type PopupSection = {heading: string; body: ReactNode};

const entryPopups: Record<PopupKey, {title: string; eyebrow: string; sections: PopupSection[]}> = {
  input: {
    title: "入力文章",
    eyebrow: "INPUT",
    sections: [
      {heading: "何者？", body: <><p>モデルに与える元の文字列です。まだニューラルネットワークが直接扱える数値にはなっていません。</p><div className="modal-example">猫が魚を食べる</div></>},
    ],
  },
  tokenizer: {
    title: "Tokenizer",
    eyebrow: "TEXT → TOKEN IDs",
    sections: [
      {heading: "何者？", body: <p>文章をトークンという単位に分割し、それぞれを語彙表のToken IDへ変換する前処理です。</p>},
      {heading: "何をする？", body: <><div className="modal-example">猫 / が / 魚 / を / 食べる</div><p>分割単位は単語とは限りません。単語の一部分、漢字、ひらがな、記号、byteなどになることがあります。Tokenizer自体はTransformerではありません。</p></>},
      {heading: "鉄球でいうと？", body: <p>文章を見て、「どの種類の鉄球を何個用意すればよいか」を決める装置です。</p>},
    ],
  },
  tokenIds: {
    title: "Token IDs",
    eyebrow: "VOCABULARY INDEX",
    sections: [
      {heading: "何者？", body: <p>各トークンに割り当てられた、語彙表上の整理番号です。</p>},
      {heading: "何をする？", body: <><div className="modal-formula">[猫, が, 魚, を, 食べる]<br/>↓<br/>[2714, 18, 963, 42, 5108]</div><p>2714という数字自体に「猫らしさ」はありません。「語彙表の2714番＝猫」という対応を示すだけです。語彙数が49,152なら、基本的に49,152種類のIDがあります。</p></>},
      {heading: "鉄球でいうと？", body: <p>Token IDは鉄球の型番です。番号が決まっただけで、まだ鉄球そのものではありません。</p>},
    ],
  },
  embedding: {
    title: "Embedding",
    eyebrow: "TOKEN ID → VECTOR",
    sections: [
      {heading: "何者？", body: <p>それぞれのToken IDに対応する、初期ベクトルを保管している表です。</p>},
      {heading: "何をする？", body: <><div className="modal-formula">Token ID「2714」<br/>↓<br/>「猫」の初期ベクトル</div><p>Token IDを使って、対応するベクトルを表から取り出します。ベクトルにはたくさんの数値が並んでいて、Transformerはその数値を使って計算します。</p></>},
      {heading: "鉄球でいうと？", body: <p>Token IDという型番を渡すと、そのトークン専用の初期トゲトゲ鉄球を倉庫から取り出す装置です。</p>},
    ],
  },
  h0: {
    title: "H₀ — 初期Hidden State",
    eyebrow: "INITIAL RESIDUAL STREAM",
    sections: [
      {heading: "何者？", body: <p>Embeddingによって作られた、入力全トークンの最初のhidden stateです。</p>},
      {heading: "何をする？", body: <><div className="modal-formula">H₀ = [h₁⁽⁰⁾, h₂⁽⁰⁾, h₃⁽⁰⁾, h₄⁽⁰⁾, h₅⁽⁰⁾]ᵀ</div><p>5トークンならH₀は1個のベクトルではなく、5個のhidden stateをまとめた行列です。各hᵢ⁽⁰⁾が1トークン分の状態で、最初のTransformer層のResidual Streamへ入ります。</p><div className="modal-flow">H₀ → H₁ → H₂ → …</div></>},
      {heading: "鉄球でいうと？", body: <p>文章中の各トークンに対応するトゲトゲ鉄球が、多次元空間上に初めて配置された状態です。5トークンなら5個あり、これからAttentionとFFNを通って文脈化されます。</p>},
    ],
  },
  attention: {title: "Attention", eyebrow: "CONTEXT MIXING / UPDATE A", sections: []},
  ffn: {title: "FFN — SwiGLU", eyebrow: "NONLINEAR TRANSFORM / UPDATE F", sections: []},
  hl: {
    title: "Hₗ — 最終Hidden State",
    eyebrow: "ALL TOKEN STATES",
    sections: [
      {heading: "何者？", body: <p>すべてのTransformer層を通り終えた、全トークンのhidden stateです。5トークンなら、ここにも5個の状態があります。</p>},
      {heading: "何をする？", body: <p>各トークンが文脈を受け取った最終結果を保持します。次の1トークンを生成するときは、この中から最後の位置の状態を使います。</p>},
      {heading: "鉄球でいうと？", body: <p>何層ものAttentionとFFNを通り、文脈に合わせてトゲの状態が変化した5個の鉄球です。</p>},
    ],
  },
  lastPosition: {
    title: "最後の位置 hₗ,ₙ",
    eyebrow: "LAST TOKEN STATE",
    sections: [
      {heading: "何者？", body: <p>Hₗに含まれる複数のhidden stateのうち、一番右端にある1トークン分の状態です。</p>},
      {heading: "何をする？", body: <p>生成時はこの1個を読み出し、次に来るトークンを予測します。前のトークンからAttentionで受け取った情報も、この状態に反映されています。</p>},
      {heading: "鉄球でいうと？", body: <p>5個の鉄球の中から、次トークン予測を担当する一番右端の鉄球だけを取り出した状態です。</p>},
    ],
  },
  finalNorm: {
    title: "Final RMSNorm",
    eyebrow: "FINAL NORMALIZATION",
    sections: [
      {heading: "何者？", body: <p>LM Headへ渡す直前に、最後のhidden stateの大きさを整える処理です。</p>},
      {heading: "何をする？", body: <p>数値が全体として大きすぎたり小さすぎたりしないように調整します。</p>},
      {heading: "鉄球でいうと？", body: <p>鉄球が持つトゲ全体の大きさを、採点しやすい基準へ揃える仕上げ工程です。</p>},
    ],
  },
  sharedEmbedding: {
    title: "Embedding E — 共有された重み",
    eyebrow: "WEIGHT TYING",
    sections: [
      {heading: "何者？", body: <p>入口でToken IDから初期ベクトルを取り出したものと、同じEmbeddingの表です。</p>},
      {heading: "何をする？", body: <p>weight tyingでは、入口のEmbeddingと出口のLM Headが同じ表を共有します。重みを二組持つのではなく、一つの表を入口と出口で使います。</p>},
      {heading: "鉄球でいうと？", body: <p>入口で鉄球を取り出した倉庫のカタログを、出口では「どのトークンに近いか」を照合するカタログとして再利用します。</p>},
    ],
  },
  lmHead: {
    title: "LM Head",
    eyebrow: "VOCABULARY SCORING",
    sections: [
      {heading: "何者？", body: <p>最後のhidden stateから、語彙中の全トークン候補に点数を付ける出口です。</p>},
      {heading: "何をする？", body: <p>語彙が49,152種類なら、49,152個すべての候補を一度に採点します。</p>},
      {heading: "鉄球でいうと？", body: <p>最後の鉄球を全トークンの見本と照らし合わせ、「どの候補とよく噛み合うか」を採点する装置です。</p>},
    ],
  },
  logits: {
    title: "Logits",
    eyebrow: "RAW SCORES",
    sections: [
      {heading: "何者？", body: <p>LM Headが出した、次トークン候補ごとの生の点数です。</p>},
      {heading: "何をする？", body: <><div className="modal-formula">「。」12.7　「た」9.6　「そして」5.8</div><p>値が大きい候補ほど選ばれやすくなりますが、まだ確率ではありません。負の値になることも、合計が1以外になることもあります。</p></>},
      {heading: "鉄球でいうと？", body: <p>最後の鉄球を全候補に照らして作った採点表です。</p>},
    ],
  },
  softmax: {
    title: "Softmax",
    eyebrow: "SCORES → PROBABILITIES",
    sections: [
      {heading: "何者？", body: <p>Logitsの生の点数を、候補ごとの確率へ変換する処理です。</p>},
      {heading: "何をする？", body: <p>点数が高い候補ほど大きな確率にし、すべての候補の確率を足すと1になるように変換します。Softmax自体は候補を選びません。</p>},
      {heading: "鉄球でいうと？", body: <p>採点表を、「次の鉄球としてどれを選びやすいか」という割合の表へ変換する装置です。</p>},
    ],
  },
  probabilities: {
    title: "確率分布",
    eyebrow: "NEXT-TOKEN PROBABILITIES",
    sections: [
      {heading: "何者？", body: <p>次トークン候補それぞれに割り当てられた、選ばれやすさの一覧です。</p>},
      {heading: "何をする？", body: <><div className="modal-formula">「。」0.62　「た」0.21　「そして」0.05</div><p>全部を足すと1になります。この分布を使って、次のSampling / Argmaxで実際の1候補を決めます。</p></>},
      {heading: "鉄球でいうと？", body: <p>次に追加する鉄球について、各型番が選ばれる可能性を並べた一覧です。</p>},
    ],
  },
  sampling: {
    title: "Sampling / Argmax",
    eyebrow: "SELECT ONE TOKEN",
    sections: [
      {heading: "何者？", body: <p>確率分布から、実際に出力する次トークンを1個選ぶ段階です。</p>},
      {heading: "何をする？", body: <p>Argmaxは最も確率が高い候補を選びます。Samplingは確率に従って候補を抽選するため、同じ入力でも別の結果になることがあります。</p>},
      {heading: "鉄球でいうと？", body: <p>候補一覧の中から、次に追加する鉄球の型番を最終決定します。</p>},
    ],
  },
  nextTokenId: {
    title: "Next Token ID",
    eyebrow: "SELECTED VOCABULARY INDEX",
    sections: [
      {heading: "何者？", body: <p>SamplingまたはArgmaxによって選ばれた、次トークンの語彙表上の番号です。</p>},
      {heading: "何をする？", body: <p>この時点で候補は1個に決まっています。ただし、まだ画面に表示する文字列ではなく、Tokenizerの語彙表にある番号です。</p>},
      {heading: "鉄球でいうと？", body: <p>次に追加する鉄球の型番が、1個に確定した状態です。</p>},
    ],
  },
  decode: {
    title: "Decode",
    eyebrow: "TOKEN ID → TEXT",
    sections: [
      {heading: "何者？", body: <p>選ばれたToken IDを、人が読めるトークン文字列へ戻す処理です。</p>},
      {heading: "何をする？", body: <p>Tokenizerの語彙表を逆向きに参照し、「このIDはどの文字列か」を調べます。</p>},
      {heading: "鉄球でいうと？", body: <p>決定した鉄球の型番を、対応する文字や単語の断片へ読み替えます。</p>},
    ],
  },
  outputString: {
    title: "出力文字列",
    eyebrow: "GENERATED TEXT",
    sections: [
      {heading: "何者？", body: <p>Decodeされた次トークンを、これまでの文章の末尾へ追加した結果です。</p>},
      {heading: "何をする？", body: <p>これで1回分の次トークン生成が完了します。文章を続ける場合は、追加されたトークンを含む状態から次の1トークンをまた生成します。</p>},
      {heading: "鉄球でいうと？", body: <p>選ばれた型番に対応する新しい鉄球が列の末尾へ加わり、その文字が画面にも表示された状態です。</p>},
    ],
  },
};

export default function Home() {
  const [activePopup, setActivePopup] = useState<PopupKey | null>(null);
  const popup = activePopup ? entryPopups[activePopup] : null;

  useEffect(() => {
    if (!activePopup) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setActivePopup(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activePopup]);

  const openFromKeyboard = (event: KeyboardEvent<SVGRectElement>, key: PopupKey) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActivePopup(key);
    }
  };

  return (
    <>
    <main>
      <section className="input-diagram-section" aria-labelledby="input-diagram-title">
        <div className="diagram-head input-head">
          <div><p>FIGURE 00</p><h2 id="input-diagram-title">Input to Initial Hidden State</h2></div>
        </div>

        <div className="diagram-scroll">
          <svg className="input-diagram" viewBox="0 0 1400 440" role="img" aria-labelledby="input-svg-title input-svg-desc">
            <title id="input-svg-title">入力文章から初期状態H₀までの流れ</title>
            <desc id="input-svg-desc">入力文章がTokenizerでToken IDsになり、Embeddingを通って初期状態H₀になる。</desc>
            <defs>
              <marker id="input-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M 0 0 L 12 6 L 0 12 z" fill="#3274e8"/></marker>
              <filter id="input-shadow" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#193052" floodOpacity=".12"/></filter>
              <linearGradient id="h0-ball" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".35" stopColor="#9cb7e5"/><stop offset="1" stopColor="#2c4674"/></linearGradient>
            </defs>

            <g className="input-grid">
              {Array.from({length: 15}, (_, i) => <line key={`iv${i}`} x1={45+i*94} y1="40" x2={45+i*94} y2="400"/>)}
              {Array.from({length: 5}, (_, i) => <line key={`ih${i}`} x1="45" y1={40+i*90} x2="1355" y2={40+i*90}/>) }
            </g>

            <path d="M 300 220 H 390 M 600 220 H 690 M 940 220 H 1030 M 1190 220 H 1260" className="pipeline-arrow" markerEnd="url(#input-arrow)"/>

            <g filter="url(#input-shadow)">
              <rect x="70" y="142" width="230" height="156" rx="18" className="stage-card sentence-card"/>
              <rect x="390" y="142" width="210" height="156" rx="18" className="stage-card tokenizer-card"/>
              <rect x="690" y="122" width="250" height="196" rx="18" className="stage-card ids-card"/>
              <rect x="1030" y="142" width="160" height="156" rx="18" className="stage-card embedding-card"/>
            </g>

            <text x="185" y="177" textAnchor="middle" className="stage-kicker">INPUT</text>
            <text x="185" y="225" textAnchor="middle" className="sentence-text">猫 が 魚 を 食べる</text>
            <text x="185" y="272" textAnchor="middle" className="stage-name">入力文章</text>

            <g transform="translate(495 194)" className="tokenizer-mark">
              <path d="M -42 0 H 42 M -23 -12 V 12 M 0 -12 V 12 M 23 -12 V 12"/>
            </g>
            <text x="495" y="255" textAnchor="middle" className="stage-name strong">Tokenizer</text>

            <text x="815" y="157" textAnchor="middle" className="stage-kicker">TOKEN IDs</text>
            <g className="id-row">
              <g><text x="732" y="183" textAnchor="middle" className="id-token-label">猫</text><rect x="713" y="192" width="38" height="48" rx="7"/><text x="732" y="221" textAnchor="middle">2714</text></g>
              <g><text x="775" y="183" textAnchor="middle" className="id-token-label">が</text><rect x="756" y="192" width="38" height="48" rx="7"/><text x="775" y="221" textAnchor="middle">18</text></g>
              <g><text x="818" y="183" textAnchor="middle" className="id-token-label">魚</text><rect x="799" y="192" width="38" height="48" rx="7"/><text x="818" y="221" textAnchor="middle">963</text></g>
              <g><text x="861" y="183" textAnchor="middle" className="id-token-label">を</text><rect x="842" y="192" width="38" height="48" rx="7"/><text x="861" y="221" textAnchor="middle">42</text></g>
              <g><text x="904" y="183" textAnchor="middle" className="id-token-label long">食べる</text><rect x="885" y="192" width="38" height="48" rx="7"/><text x="904" y="221" textAnchor="middle">5108</text></g>
            </g>
            <text x="815" y="278" textAnchor="middle" className="stage-name">Token IDs</text>

            <g className="embedding-matrix" transform="translate(1069 174)">
              {Array.from({length: 4}, (_, row) => Array.from({length: 6}, (_, col) => <rect key={`${row}-${col}`} x={col*14} y={row*14} width="9" height="9" rx="2"/>))}
            </g>
            <text x="1110" y="267" textAnchor="middle" className="stage-name strong embedding-label">Embedding</text>

            <g className="h0-output">
              <path d="M 1262 220 H 1355" className="h0-line"/>
              <g transform="translate(1308 220)"><StateCluster gradient="h0-ball" scale={.72}/></g>
            </g>
            <text x="1308" y="163" textAnchor="middle" className="h0-name">H₀</text>
            <text x="1308" y="293" textAnchor="middle" className="stage-name">初期状態</text>

            <g className="input-hit-areas">
              <rect x="70" y="142" width="230" height="156" rx="18" className="node-hit-area" role="button" tabIndex={0} aria-label="入力文章の詳細を開く" onClick={() => setActivePopup("input")} onKeyDown={(event) => openFromKeyboard(event, "input")}/>
              <rect x="390" y="142" width="210" height="156" rx="18" className="node-hit-area" role="button" tabIndex={0} aria-label="Tokenizerの詳細を開く" onClick={() => setActivePopup("tokenizer")} onKeyDown={(event) => openFromKeyboard(event, "tokenizer")}/>
              <rect x="690" y="122" width="250" height="196" rx="18" className="node-hit-area" role="button" tabIndex={0} aria-label="Token IDsの詳細を開く" onClick={() => setActivePopup("tokenIds")} onKeyDown={(event) => openFromKeyboard(event, "tokenIds")}/>
              <rect x="1030" y="142" width="160" height="156" rx="18" className="node-hit-area" role="button" tabIndex={0} aria-label="Embeddingの詳細を開く" onClick={() => setActivePopup("embedding")} onKeyDown={(event) => openFromKeyboard(event, "embedding")}/>
              <rect x="1250" y="135" width="116" height="175" rx="18" className="node-hit-area" role="button" tabIndex={0} aria-label="H0の詳細を開く" onClick={() => setActivePopup("h0")} onKeyDown={(event) => openFromKeyboard(event, "h0")}/>
            </g>
          </svg>
        </div>
      </section>

      <section className="diagram-section" aria-labelledby="diagram-title">
          <div className="diagram-head">
            <div><p>FIGURE 01</p><h2 id="diagram-title">Pre-Norm Transformer Block</h2></div>
            <div className="legend"><span className="residual">残差ストリーム</span><span className="attention">Attention枝</span><span className="ffn">FFN枝</span></div>
          </div>

          <div className="diagram-scroll">
            <svg className="diagram" viewBox="0 0 1400 650" role="img" aria-labelledby="svg-title svg-desc">
              <title id="svg-title">Pre-Norm Transformer層の残差ストリーム</title>
              <desc id="svg-desc">HからAttention更新量Aを作って加算しH primeを得る。H primeからFFN更新量Fを作って加算しH double primeを得る。</desc>
              <defs>
                <marker id="arrow-main" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 12 6 L 0 12 z" fill="#17243d"/></marker>
                <marker id="arrow-blue" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 12 6 L 0 12 z" fill="#3274e8"/></marker>
                <marker id="arrow-pink" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 12 6 L 0 12 z" fill="#e94a83"/></marker>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#193052" floodOpacity=".10"/></filter>
                <linearGradient id="ball" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".35" stopColor="#a8bbdb"/><stop offset="1" stopColor="#334b75"/></linearGradient>
              </defs>

              <g className="grid">
                {Array.from({length: 15}, (_, i) => <line key={`v${i}`} x1={50+i*93} y1="50" x2={50+i*93} y2="610"/>)}
                {Array.from({length: 7}, (_, i) => <line key={`h${i}`} x1="50" y1={50+i*93} x2="1350" y2={50+i*93}/>)}
              </g>

              <text x="55" y="175" className="lane-label">RESIDUAL STREAM / 本流</text>
              <path d="M 70 250 H 1325" className="main-line" markerEnd="url(#arrow-main)"/>

              <g className="state state-h" transform="translate(112 250)"><StateCluster gradient="ball" scale={.78}/></g>
              <text x="95" y="205" className="state-name">H</text>
              <text x="70" y="310" className="state-caption">入力状態</text>

              <circle cx="580" cy="250" r="22" className="add add-a"/>
              <path d="M 570 250 H 590 M 580 240 V 260" className="plus"/>
              <text x="553" y="205" className="equation-label">H′ = H + A</text>

              <g className="state" transform="translate(705 250)"><StateCluster gradient="ball" scale={.78}/></g>
              <text x="690" y="205" className="state-name">H′</text>
              <text x="651" y="310" className="state-caption">Attention後</text>

              <circle cx="1155" cy="250" r="22" className="add add-f"/>
              <path d="M 1145 250 H 1165 M 1155 240 V 260" className="plus"/>
              <text x="1105" y="205" className="equation-label">H″ = H′ + F</text>

              <g className="state" transform="translate(1272 250)"><StateCluster gradient="ball" scale={.78}/></g>
              <text x="1254" y="205" className="state-name">H″</text>
              <text x="1212" y="310" className="state-caption">次の層の H</text>

              <path d="M 190 250 V 365" className="branch-blue" markerEnd="url(#arrow-blue)"/>
              <circle cx="190" cy="250" r="5" className="tap blue"/>
              <text x="205" y="326" className="branch-note blue-text">H を枝へ複製</text>

              <g filter="url(#shadow)">
                <rect x="145" y="385" width="200" height="78" rx="12" className="box norm-box"/>
                <text x="245" y="416" textAnchor="middle" className="box-kicker">NORMALIZE</text>
                <text x="245" y="444" textAnchor="middle" className="box-title">RMSNorm(H)</text>
                <rect x="385" y="385" width="170" height="78" rx="12" className="box attention-box"/>
                <text x="470" y="416" textAnchor="middle" className="box-kicker light">MIX CONTEXT</text>
                <text x="470" y="444" textAnchor="middle" className="box-title light">Attention</text>
              </g>
              <path d="M 345 424 H 385" className="branch-blue" markerEnd="url(#arrow-blue)"/>
              <path d="M 555 424 H 580 V 280" className="branch-blue" markerEnd="url(#arrow-blue)"/>
              <text x="592" y="355" className="update blue-text">A</text>
              <text x="350" y="495" textAnchor="middle" className="branch-explain">正規化した H から、追加する更新量 A を作る</text>

              <path d="M 760 250 V 365" className="branch-pink" markerEnd="url(#arrow-pink)"/>
              <circle cx="760" cy="250" r="5" className="tap pink"/>
              <text x="775" y="326" className="branch-note pink-text">H′ を枝へ複製</text>

              <g filter="url(#shadow)">
                <rect x="715" y="385" width="220" height="78" rx="12" className="box norm-box-pink"/>
                <text x="825" y="416" textAnchor="middle" className="box-kicker">NORMALIZE</text>
                <text x="825" y="444" textAnchor="middle" className="box-title">RMSNorm(H′)</text>
                <rect x="975" y="385" width="155" height="78" rx="12" className="box ffn-box"/>
                <text x="1052" y="416" textAnchor="middle" className="box-kicker light">TRANSFORM</text>
                <text x="1052" y="444" textAnchor="middle" className="box-title light">FFN</text>
              </g>
              <path d="M 935 424 H 975" className="branch-pink" markerEnd="url(#arrow-pink)"/>
              <path d="M 1130 424 H 1155 V 280" className="branch-pink" markerEnd="url(#arrow-pink)"/>
              <text x="1167" y="355" className="update pink-text">F</text>
              <text x="920" y="495" textAnchor="middle" className="branch-explain">正規化した H′ から、追加する更新量 F を作る</text>

              <path d="M 112 315 C 112 350 112 510 300 555 S 695 555 705 315" className="history-path"/>
              <text x="408" y="580" textAnchor="middle" className="history-label">H は消えない。A が足されて H′ になる。</text>
              <path d="M 705 315 C 705 350 705 510 890 555 S 1265 555 1272 315" className="history-path pink-history"/>
              <text x="998" y="580" textAnchor="middle" className="history-label">H′ も消えない。F が足されて H″ になる。</text>

              <g className="block-hit-areas">
                <rect x="385" y="385" width="170" height="78" rx="12" className="node-hit-area" role="button" tabIndex={0} aria-label="Attentionの詳しい解説を開く" onClick={() => setActivePopup("attention")} onKeyDown={(event) => openFromKeyboard(event, "attention")}/>
                <rect x="975" y="385" width="155" height="78" rx="12" className="node-hit-area" role="button" tabIndex={0} aria-label="FFNの詳しい解説を開く" onClick={() => setActivePopup("ffn")} onKeyDown={(event) => openFromKeyboard(event, "ffn")}/>
              </g>
            </svg>
          </div>
      </section>

      <section className="output-diagram-section" aria-labelledby="output-diagram-title">
        <div className="diagram-head output-head">
          <div><p>FIGURE 02</p><h2 id="output-diagram-title">From Hidden State to Next Token</h2></div>
        </div>

        <div className="diagram-scroll">
          <svg className="output-diagram" viewBox="0 0 1400 680" role="img" aria-labelledby="output-svg-title output-svg-desc">
            <title id="output-svg-title">最終hidden stateから次トークンまでの流れ</title>
            <desc id="output-svg-desc">最終hidden stateを正規化し、Embeddingと共有されたLM HeadでLogitsを作り、Softmaxで確率に変換して次トークンを選ぶ。</desc>
            <defs>
              <marker id="output-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 12 6 L 0 12 z" fill="#17243d"/></marker>
              <marker id="tie-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 12 6 L 0 12 z" fill="#3274e8"/></marker>
              <filter id="output-shadow" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="9" stdDeviation="10" floodColor="#193052" floodOpacity=".11"/></filter>
              <linearGradient id="output-ball" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".35" stopColor="#a8bbdb"/><stop offset="1" stopColor="#334b75"/></linearGradient>
            </defs>

            <g className="output-grid">
              {Array.from({length: 15}, (_, i) => <line key={`ov${i}`} x1={45+i*94} y1="40" x2={45+i*94} y2="640"/>)}
              {Array.from({length: 7}, (_, i) => <line key={`oh${i}`} x1="45" y1={40+i*100} x2="1355" y2={40+i*100}/>) }
            </g>

            <path d="M 138 260 H 170 M 300 260 H 350 M 500 260 H 560 M 720 260 H 780 M 950 260 H 1010 M 1130 260 H 1190" className="output-flow" markerEnd="url(#output-arrow)"/>

            <g transform="translate(90 260)"><StateCluster gradient="output-ball" scale={.76}/></g>
            <text x="90" y="174" textAnchor="middle" className="output-state-name">H<tspan baselineShift="sub" fontSize="14">L</tspan></text>
            <text x="90" y="345" textAnchor="middle" className="output-dimension">全トークン · 5 × d<tspan baselineShift="sub" fontSize="8">model</tspan></text>

            <g filter="url(#output-shadow)">
              <rect x="170" y="190" width="130" height="140" rx="15" className="output-card last-state-card"/>
              <rect x="350" y="205" width="150" height="110" rx="15" className="output-card final-norm-card"/>
              <rect x="560" y="195" width="160" height="130" rx="15" className="output-card lm-head-card"/>
              <rect x="780" y="165" width="170" height="190" rx="15" className="output-card logits-card"/>
              <rect x="1010" y="205" width="120" height="110" rx="15" className="output-card softmax-card"/>
              <rect x="1190" y="150" width="170" height="210" rx="15" className="output-card probability-card"/>
              <rect x="565" y="55" width="150" height="72" rx="13" className="shared-weight-card"/>
              <rect x="1190" y="430" width="170" height="85" rx="15" className="output-card sampling-card"/>
              <rect x="900" y="430" width="190" height="85" rx="15" className="output-card token-id-card"/>
              <rect x="650" y="430" width="170" height="85" rx="15" className="output-card decode-card"/>
              <rect x="390" y="430" width="180" height="85" rx="15" className="output-card string-card"/>
            </g>

            <text x="235" y="214" textAnchor="middle" className="output-kicker">LAST POSITION</text>
            <g transform="translate(235 260)"><SpikyBall gradient="output-ball" scale={.9} variant={4}/></g>
            <text x="235" y="311" textAnchor="middle" className="output-state-single">h<tspan baselineShift="sub" fontSize="11">L,n</tspan></text>

            <text x="425" y="239" textAnchor="middle" className="output-kicker">NORMALIZE</text>
            <text x="425" y="275" textAnchor="middle" className="output-card-title">Final</text>
            <text x="425" y="299" textAnchor="middle" className="output-card-title">RMSNorm</text>

            <text x="640" y="233" textAnchor="middle" className="output-kicker light">VOCABULARY SCORE</text>
            <text x="640" y="271" textAnchor="middle" className="output-card-title light">LM Head</text>
            <text x="640" y="300" textAnchor="middle" className="output-equation light">hEᵀ</text>

            <text x="640" y="82" textAnchor="middle" className="output-kicker">INPUT LOOKUP</text>
            <text x="640" y="109" textAnchor="middle" className="output-card-title">Embedding E</text>
            <path d="M 640 130 V 182" className="weight-tie-line" markerEnd="url(#tie-arrow)"/>
            <text x="654" y="158" className="weight-tie-label">WEIGHT TYING / 同じ E</text>

            <text x="865" y="195" textAnchor="middle" className="output-kicker">LOGITS · 49,152 SCORES</text>
            <g className="score-table">
              <text x="805" y="235">。</text><text x="925" y="235" textAnchor="end">12.7</text>
              <text x="805" y="265">た</text><text x="925" y="265" textAnchor="end">9.6</text>
              <text x="805" y="295">そして</text><text x="925" y="295" textAnchor="end">5.8</text>
              <text x="805" y="325">猫</text><text x="925" y="325" textAnchor="end">3.1</text>
            </g>

            <text x="1070" y="239" textAnchor="middle" className="output-kicker light">NORMALIZE</text>
            <text x="1070" y="276" textAnchor="middle" className="output-card-title light">Softmax</text>
            <text x="1070" y="300" textAnchor="middle" className="output-equation light">eᶻ / Σeᶻ</text>

            <text x="1275" y="182" textAnchor="middle" className="output-kicker">PROBABILITIES · Σp = 1</text>
            <g className="probability-list">
              <text x="1210" y="225">。</text><rect x="1235" y="210" width="95" height="18" rx="5" className="prob-track"/><rect x="1235" y="210" width="70" height="18" rx="5" className="prob-fill selected"/><text x="1340" y="224" textAnchor="end">0.62</text>
              <text x="1210" y="267">た</text><rect x="1235" y="252" width="95" height="18" rx="5" className="prob-track"/><rect x="1235" y="252" width="34" height="18" rx="5" className="prob-fill"/><text x="1340" y="266" textAnchor="end">0.21</text>
              <text x="1210" y="309">そして</text><rect x="1265" y="294" width="65" height="18" rx="5" className="prob-track"/><rect x="1265" y="294" width="12" height="18" rx="5" className="prob-fill"/><text x="1340" y="308" textAnchor="end">0.05</text>
            </g>

            <path d="M 1275 360 V 417 M 1190 472 H 1103 M 900 472 H 833 M 650 472 H 583" className="selection-line" markerEnd="url(#output-arrow)"/>

            <text x="1275" y="459" textAnchor="middle" className="output-kicker light">SELECT</text>
            <text x="1275" y="488" textAnchor="middle" className="output-card-title light small">Sampling / Argmax</text>

            <text x="995" y="459" textAnchor="middle" className="output-kicker">NEXT TOKEN ID</text>
            <text x="995" y="493" textAnchor="middle" className="token-id-value">j*</text>

            <text x="735" y="459" textAnchor="middle" className="output-kicker light">ID → TOKEN</text>
            <text x="735" y="492" textAnchor="middle" className="output-card-title light">Decode</text>

            <text x="480" y="459" textAnchor="middle" className="output-kicker light">OUTPUT STRING</text>
            <text x="480" y="497" textAnchor="middle" className="selected-token">「。」</text>

            <g className="output-hit-areas">
              <rect x="22" y="165" width="125" height="190" rx="18" className="node-hit-area" role="button" tabIndex={0} aria-label="最終Hidden Stateの詳細を開く" onClick={() => setActivePopup("hl")} onKeyDown={(event) => openFromKeyboard(event, "hl")}/>
              <rect x="170" y="190" width="130" height="140" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="最後の位置の詳細を開く" onClick={() => setActivePopup("lastPosition")} onKeyDown={(event) => openFromKeyboard(event, "lastPosition")}/>
              <rect x="350" y="205" width="150" height="110" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="Final RMSNormの詳細を開く" onClick={() => setActivePopup("finalNorm")} onKeyDown={(event) => openFromKeyboard(event, "finalNorm")}/>
              <rect x="565" y="55" width="150" height="72" rx="13" className="node-hit-area" role="button" tabIndex={0} aria-label="共有Embeddingの詳細を開く" onClick={() => setActivePopup("sharedEmbedding")} onKeyDown={(event) => openFromKeyboard(event, "sharedEmbedding")}/>
              <rect x="560" y="195" width="160" height="130" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="LM Headの詳細を開く" onClick={() => setActivePopup("lmHead")} onKeyDown={(event) => openFromKeyboard(event, "lmHead")}/>
              <rect x="780" y="165" width="170" height="190" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="Logitsの詳細を開く" onClick={() => setActivePopup("logits")} onKeyDown={(event) => openFromKeyboard(event, "logits")}/>
              <rect x="1010" y="205" width="120" height="110" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="Softmaxの詳細を開く" onClick={() => setActivePopup("softmax")} onKeyDown={(event) => openFromKeyboard(event, "softmax")}/>
              <rect x="1190" y="150" width="170" height="210" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="確率分布の詳細を開く" onClick={() => setActivePopup("probabilities")} onKeyDown={(event) => openFromKeyboard(event, "probabilities")}/>
              <rect x="1190" y="430" width="170" height="85" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="SamplingとArgmaxの詳細を開く" onClick={() => setActivePopup("sampling")} onKeyDown={(event) => openFromKeyboard(event, "sampling")}/>
              <rect x="900" y="430" width="190" height="85" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="Next Token IDの詳細を開く" onClick={() => setActivePopup("nextTokenId")} onKeyDown={(event) => openFromKeyboard(event, "nextTokenId")}/>
              <rect x="650" y="430" width="170" height="85" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="Decodeの詳細を開く" onClick={() => setActivePopup("decode")} onKeyDown={(event) => openFromKeyboard(event, "decode")}/>
              <rect x="390" y="430" width="180" height="85" rx="15" className="node-hit-area" role="button" tabIndex={0} aria-label="出力文字列の詳細を開く" onClick={() => setActivePopup("outputString")} onKeyDown={(event) => openFromKeyboard(event, "outputString")}/>
            </g>
          </svg>
        </div>
      </section>
    </main>
    {popup && (
      <div className="modal-backdrop" onMouseDown={() => setActivePopup(null)}>
        <section className={`info-modal${activePopup === "attention" || activePopup === "ffn" ? " deep-modal" : ""}`} role="dialog" aria-modal="true" aria-labelledby="info-modal-title" onMouseDown={(event) => event.stopPropagation()}>
          <button className="modal-close" type="button" aria-label="閉じる" autoFocus onClick={() => setActivePopup(null)}>×</button>
          <p className="modal-eyebrow">{popup.eyebrow}</p>
          <h3 id="info-modal-title">{popup.title}</h3>
          {activePopup === "attention" ? <AttentionLesson/> : activePopup === "ffn" ? <FfnLesson/> : <div className="modal-sections">
            {popup.sections.map((section) => (
              <section key={section.heading} className={`modal-section${section.heading === "鉄球でいうと？" ? " metaphor" : ""}`}>
                <h4>{section.heading}</h4>
                <div>{section.body}</div>
              </section>
            ))}
          </div>}
        </section>
      </div>
    )}
    </>
  );
}
