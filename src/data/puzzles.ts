export interface Node {
  id: number
  x: number
  y: number
  label?: string
}

export interface Edge {
  from: number
  to: number
}

export interface Puzzle {
  id: string
  title: string
  description: string
  hint: string
  nodes: Node[]
  edges: Edge[]
  chromaticNumber: number // minimum colors needed
  difficulty: 1 | 2 | 3
  funFact: string
}

export const puzzles: Puzzle[] = [
  {
    id: 'triangle',
    title: '三角形',
    description: '3つのノードが互いに繋がった最もシンプルなグラフ。最少何色必要？',
    hint: '3つのノードすべてが隣接しているので、すべて違う色が必要です。',
    nodes: [
      { id: 0, x: 200, y: 80, label: 'A' },
      { id: 1, x: 80, y: 280, label: 'B' },
      { id: 2, x: 320, y: 280, label: 'C' },
    ],
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 2, to: 0 },
    ],
    chromaticNumber: 3,
    difficulty: 1,
    funFact: '完全グラフ K₃ とも呼ばれます。K₃ の彩色数は 3 で、三角形が「奇数サイクル」であることを意味します。偶数サイクルは常に 2 色で塗れます！'
  },
  {
    id: 'path4',
    title: '一本道（4ノード）',
    description: '4つのノードが一列に並んだパスグラフ。',
    hint: '隣同士を違う色にすれば、2色で交互に塗れます。',
    nodes: [
      { id: 0, x: 60, y: 180 },
      { id: 1, x: 180, y: 180 },
      { id: 2, x: 300, y: 180 },
      { id: 3, x: 420, y: 180 },
    ],
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 2, to: 3 },
    ],
    chromaticNumber: 2,
    difficulty: 1,
    funFact: 'パスグラフ（木グラフ）は必ず 2 色で塗れます。木グラフに奇数サイクルは存在しないため、二部グラフになるからです。'
  },
  {
    id: 'cycle5',
    title: '五角形（C₅）',
    description: '5つのノードが環状に繋がった奇数サイクル。',
    hint: '奇数サイクルは 2 色では塗れません。3 色試してみましょう。',
    nodes: [
      { id: 0, x: 200, y: 60 },
      { id: 1, x: 360, y: 160 },
      { id: 2, x: 300, y: 320 },
      { id: 3, x: 100, y: 320 },
      { id: 4, x: 40, y: 160 },
    ],
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 2, to: 3 },
      { from: 3, to: 4 },
      { from: 4, to: 0 },
    ],
    chromaticNumber: 3,
    difficulty: 1,
    funFact: '奇数サイクル Cₙ（n が奇数）の彩色数は 3 です。偶数サイクルは 2 色。これがグラフの彩色数と「奇数サイクルの有無」の深い関係です。'
  },
  {
    id: 'bipartite',
    title: '二部グラフ（K₂,₃）',
    description: '左2ノードと右3ノードが互いに全辺で繋がった完全二部グラフ。',
    hint: '二部グラフは常に 2 色で塗れます。左グループを一色、右グループをもう一色で。',
    nodes: [
      { id: 0, x: 100, y: 120, label: 'L1' },
      { id: 1, x: 100, y: 280, label: 'L2' },
      { id: 2, x: 300, y: 60, label: 'R1' },
      { id: 3, x: 300, y: 200, label: 'R2' },
      { id: 4, x: 300, y: 340, label: 'R3' },
    ],
    edges: [
      { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 },
      { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 4 },
    ],
    chromaticNumber: 2,
    difficulty: 1,
    funFact: '二部グラフは「奇数サイクルを含まないグラフ」と等価です（ケーニッヒの定理）。地図の塗り分けで「隣接するもの同士を違う色に」する問題は二部グラフを含む一般問題です。'
  },
  {
    id: 'petersen',
    title: 'ペテルセングラフ',
    description: '10ノード15辺の有名な正則グラフ。彩色数は？',
    hint: '外側5角形・内側5角形・連結辺の構造です。3色で塗れます。',
    nodes: [
      { id: 0, x: 200, y: 40 },
      { id: 1, x: 360, y: 145 },
      { id: 2, x: 295, y: 320 },
      { id: 3, x: 105, y: 320 },
      { id: 4, x: 40, y: 145 },
      { id: 5, x: 200, y: 130 },
      { id: 6, x: 270, y: 200 },
      { id: 7, x: 235, y: 280 },
      { id: 8, x: 165, y: 280 },
      { id: 9, x: 130, y: 200 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
      { from: 3, to: 4 }, { from: 4, to: 0 },
      { from: 5, to: 7 }, { from: 7, to: 9 }, { from: 9, to: 6 },
      { from: 6, to: 8 }, { from: 8, to: 5 },
      { from: 0, to: 5 }, { from: 1, to: 6 }, { from: 2, to: 7 },
      { from: 3, to: 8 }, { from: 4, to: 9 },
    ],
    chromaticNumber: 3,
    difficulty: 2,
    funFact: 'ペテルセングラフは「頂点 3 連結・辺 3 連結・ハミルトン閉路なし」という稀有な性質を持ちます。グラフ理論の反例として頻繁に使われる有名グラフです。'
  },
  {
    id: 'k4',
    title: '完全グラフ K₄',
    description: '4つのノードが互いにすべて繋がった完全グラフ。',
    hint: '完全グラフ Kₙ の彩色数は n です。4ノードなら4色必要。',
    nodes: [
      { id: 0, x: 200, y: 60, label: 'A' },
      { id: 1, x: 340, y: 240, label: 'B' },
      { id: 2, x: 200, y: 340, label: 'C' },
      { id: 3, x: 60, y: 240, label: 'D' },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 },
      { from: 1, to: 2 }, { from: 1, to: 3 },
      { from: 2, to: 3 },
    ],
    chromaticNumber: 4,
    difficulty: 1,
    funFact: '4色定理は「任意の平面グラフは 4 色で塗れる」という定理で、K₄ がその限界を示します。1976年、コンピュータを使った最初の大定理の証明として数学史上有名です。'
  },
  {
    id: 'wheel5',
    title: '車輪グラフ W₅',
    description: '中心ノードと外側5角形が繋がった車輪型グラフ。',
    hint: '中心ノードはすべての外側ノードと隣接しています。中心の色に注目！',
    nodes: [
      { id: 0, x: 200, y: 200, label: '中心' },
      { id: 1, x: 200, y: 60 },
      { id: 2, x: 360, y: 145 },
      { id: 3, x: 295, y: 320 },
      { id: 4, x: 105, y: 320 },
      { id: 5, x: 40, y: 145 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 },
      { from: 0, to: 4 }, { from: 0, to: 5 },
      { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 },
      { from: 4, to: 5 }, { from: 5, to: 1 },
    ],
    chromaticNumber: 4,
    difficulty: 2,
    funFact: '車輪グラフ Wₙ（外周が奇数サイクルなら4色、偶数サイクルなら3色）。外側の五角形が奇数サイクルのため、中心を含む内側の三角形ができ、4色必要になります。'
  },
  {
    id: 'grid3x3',
    title: '3×3 グリッド',
    description: '格子状に並んだ9ノード。地図の塗り分けに似た問題。',
    hint: 'グリッドは二部グラフです。市松模様のように2色で塗れます。',
    nodes: [
      { id: 0, x: 80, y: 80 }, { id: 1, x: 200, y: 80 }, { id: 2, x: 320, y: 80 },
      { id: 3, x: 80, y: 200 }, { id: 4, x: 200, y: 200 }, { id: 5, x: 320, y: 200 },
      { id: 6, x: 80, y: 320 }, { id: 7, x: 200, y: 320 }, { id: 8, x: 320, y: 320 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 1, to: 2 },
      { from: 3, to: 4 }, { from: 4, to: 5 },
      { from: 6, to: 7 }, { from: 7, to: 8 },
      { from: 0, to: 3 }, { from: 3, to: 6 },
      { from: 1, to: 4 }, { from: 4, to: 7 },
      { from: 2, to: 5 }, { from: 5, to: 8 },
    ],
    chromaticNumber: 2,
    difficulty: 1,
    funFact: 'グリッドグラフはすべて二部グラフです。チェス盤の白黒が完璧な2彩色の例です。ルークとビショップがどのマスにも移動できる問題と深く関連します。'
  },
  {
    id: 'grotzsch',
    title: 'グレッチュグラフ',
    description: '三角形（三サイクル）なしで彩色数が 4 の最小グラフ。',
    hint: '三角形が一切ないのに4色必要！なぜだと思いますか？',
    nodes: [
      { id: 0, x: 200, y: 40 },
      { id: 1, x: 340, y: 120 },
      { id: 2, x: 290, y: 300 },
      { id: 3, x: 110, y: 300 },
      { id: 4, x: 60, y: 120 },
      { id: 5, x: 200, y: 115 },
      { id: 6, x: 265, y: 165 },
      { id: 7, x: 240, y: 245 },
      { id: 8, x: 160, y: 245 },
      { id: 9, x: 135, y: 165 },
      { id: 10, x: 200, y: 195 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 0 },
      { from: 0, to: 5 }, { from: 0, to: 6 },
      { from: 1, to: 5 }, { from: 1, to: 7 },
      { from: 2, to: 6 }, { from: 2, to: 8 },
      { from: 3, to: 7 }, { from: 3, to: 9 },
      { from: 4, to: 8 }, { from: 4, to: 9 },
      { from: 5, to: 10 }, { from: 6, to: 10 }, { from: 7, to: 10 }, { from: 8, to: 10 }, { from: 9, to: 10 },
    ],
    chromaticNumber: 4,
    difficulty: 3,
    funFact: 'グレッチュグラフは三角形を含まないのに4色必要という「反直感的」なグラフです。「三角形がなければ3色で十分」というのは間違い！グラフ理論で有名な反例の一つ。'
  },
  {
    id: 'map4countries',
    title: '4国の地図',
    description: '4つの国が複雑に隣接した地図グラフ。',
    hint: '地図問題は平面グラフなので4色以内で塗れます。',
    nodes: [
      { id: 0, x: 200, y: 60, label: '国A' },
      { id: 1, x: 80, y: 200, label: '国B' },
      { id: 2, x: 320, y: 200, label: '国C' },
      { id: 3, x: 200, y: 320, label: '国D' },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 0, to: 2 },
      { from: 1, to: 2 }, { from: 1, to: 3 },
      { from: 2, to: 3 },
    ],
    chromaticNumber: 3,
    difficulty: 1,
    funFact: '4色定理（1976年証明）：平面グラフはすべて4色以内で彩色できます。ここでは3色で十分ですが、K₄（4国が互いに隣接）なら4色必要。実際の地図は4色で全国を塗り分けられます。'
  },
  {
    id: 'cycle6plus',
    title: '六角形 + 対角線',
    description: '6ノードの六角形に対角線を加えたグラフ。',
    hint: '六角形だけなら2色ですが、対角線があると…',
    nodes: [
      { id: 0, x: 200, y: 50 },
      { id: 1, x: 340, y: 120 },
      { id: 2, x: 340, y: 280 },
      { id: 3, x: 200, y: 350 },
      { id: 4, x: 60, y: 280 },
      { id: 5, x: 60, y: 120 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
      { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
      { from: 0, to: 3 }, { from: 1, to: 4 },
    ],
    chromaticNumber: 3,
    difficulty: 2,
    funFact: '六角形（偶数サイクル）は2色で塗れますが、対角線を加えると奇数サイクルが生まれ、3色必要になります。グラフの「奇数サイクルの有無」が彩色数を決定づけます。'
  },
  {
    id: 'flower',
    title: '花びらグラフ',
    description: '中心ノードを共有する三角形が5枚並んだ花形グラフ。',
    hint: '中心を共有する三角形が放射状に並んでいます。三角形の彩色から考えて。',
    nodes: [
      { id: 0, x: 200, y: 200, label: '中心' },
      { id: 1, x: 200, y: 60 },
      { id: 2, x: 340, y: 130 },
      { id: 3, x: 310, y: 300 },
      { id: 4, x: 90, y: 300 },
      { id: 5, x: 60, y: 130 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 2 },
      { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 2, to: 3 },
      { from: 0, to: 3 }, { from: 0, to: 4 }, { from: 3, to: 4 },
      { from: 0, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      { from: 0, to: 5 }, { from: 0, to: 1 }, { from: 5, to: 1 },
    ],
    chromaticNumber: 3,
    difficulty: 2,
    funFact: '花びらグラフ（Friendship Graph）では中心ノードはすべてのノードと隣接します。「友達関係のグラフ（任意の2人がちょうど1人の共通の友人を持つ）」は必ずこの形になるという「友情定理」があります。'
  },
  {
    id: 'k5',
    title: '完全グラフ K₅',
    description: '5つのノードが互いにすべて繋がった完全グラフ。彩色数は？',
    hint: '完全グラフ Kₙ の彩色数は必ずノード数と同じです。',
    nodes: [
      { id: 0, x: 200, y: 50 },
      { id: 1, x: 360, y: 155 },
      { id: 2, x: 300, y: 335 },
      { id: 3, x: 100, y: 335 },
      { id: 4, x: 40, y: 155 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 },
      { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 4 },
      { from: 2, to: 3 }, { from: 2, to: 4 },
      { from: 3, to: 4 },
    ],
    chromaticNumber: 5,
    difficulty: 2,
    funFact: 'K₅ は平面上に辺が交差せずに描けない（非平面グラフ）最小グラフの一つです。「クラトフスキーの定理」によれば、K₅ または K₃,₃ を部分グラフに含む場合、そのグラフは平面グラフではありません。'
  },
  {
    id: 'mycielski',
    title: 'ミシェルスキー構成グラフ',
    description: '三角形なし・彩色数 4 の別の有名なグラフ。',
    hint: '三角形を含まないのに4色必要！グレッチュより少ないノード数で実現。',
    nodes: [
      { id: 0, x: 200, y: 50, label: 'v₁' },
      { id: 1, x: 340, y: 250, label: 'v₂' },
      { id: 2, x: 60, y: 250, label: 'v₃' },
      { id: 3, x: 200, y: 150, label: 'u₁' },
      { id: 4, x: 300, y: 310, label: 'u₂' },
      { id: 5, x: 100, y: 310, label: 'u₃' },
      { id: 6, x: 200, y: 360, label: 'w' },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 0 },
      { from: 3, to: 1 }, { from: 3, to: 2 },
      { from: 4, to: 0 }, { from: 4, to: 2 },
      { from: 5, to: 0 }, { from: 5, to: 1 },
      { from: 6, to: 3 }, { from: 6, to: 4 }, { from: 6, to: 5 },
    ],
    chromaticNumber: 4,
    difficulty: 3,
    funFact: 'ミシェルスキー構成は「三角形なし」のまま彩色数を無限に増やせることを示した構成法です。これによって「三角形がなければ2色か3色で十分」という直感が根本的に間違いであることが証明されました。'
  },
  {
    id: 'dodecahedron',
    title: '正十二面体グラフ',
    description: '正十二面体の頂点と辺からなる20ノードのグラフ。',
    hint: '正多面体グラフはすべて平面グラフなので4色以内。ペンタゴン構造に注目。',
    nodes: [
      { id: 0, x: 200, y: 30 },
      { id: 1, x: 290, y: 80 }, { id: 2, x: 340, y: 180 }, { id: 3, x: 290, y: 270 }, { id: 4, x: 200, y: 300 },
      { id: 5, x: 110, y: 270 }, { id: 6, x: 60, y: 180 }, { id: 7, x: 110, y: 80 },
      { id: 8, x: 200, y: 120 },
      { id: 9, x: 260, y: 155 }, { id: 10, x: 240, y: 235 }, { id: 11, x: 160, y: 235 }, { id: 12, x: 140, y: 155 },
      { id: 13, x: 290, y: 350 }, { id: 14, x: 340, y: 260 },
      { id: 15, x: 340, y: 120 }, { id: 16, x: 290, y: 25 },
      { id: 17, x: 110, y: 25 }, { id: 18, x: 60, y: 120 },
      { id: 19, x: 60, y: 260 },
    ],
    edges: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 },
      { from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 0 },
      { from: 0, to: 8 }, { from: 8, to: 9 }, { from: 9, to: 10 }, { from: 10, to: 11 }, { from: 11, to: 12 }, { from: 12, to: 8 },
      { from: 1, to: 16 }, { from: 16, to: 17 }, { from: 17, to: 7 },
      { from: 2, to: 15 }, { from: 15, to: 16 },
      { from: 2, to: 14 }, { from: 14, to: 3 }, { from: 14, to: 9 },
      { from: 4, to: 13 }, { from: 13, to: 10 }, { from: 13, to: 3 },
      { from: 5, to: 19 }, { from: 19, to: 11 }, { from: 19, to: 6 },
      { from: 6, to: 18 }, { from: 18, to: 12 }, { from: 18, to: 7 },
    ],
    chromaticNumber: 3,
    difficulty: 3,
    funFact: '正十二面体グラフは3色で塗れます。これはハミルトン閉路（全ノードを一度だけ通る閉路）が存在するためです。ハミルトン閉路を持つ平面グラフは常に3色以内で塗れます（タイトの定理）。'
  },
]
