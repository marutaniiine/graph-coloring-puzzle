import { useState, useCallback } from 'react'
import type { Puzzle } from './data/puzzles'
import { puzzles } from './data/puzzles'
import './App.css'

const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6', '#f97316']
const COLOR_NAMES = ['赤', '青', '緑', '黄', '紫', 'ピンク', 'ティール', 'オレンジ']

type Screen = 'home' | 'puzzle' | 'complete' | 'sandbox'

interface NodeColoring {
  [nodeId: number]: number // color index, -1 = no color
}

function isValidColoring(coloring: NodeColoring, puzzle: Puzzle): boolean {
  for (const edge of puzzle.edges) {
    const ca = coloring[edge.from]
    const cb = coloring[edge.to]
    if (ca !== undefined && ca >= 0 && cb !== undefined && cb >= 0 && ca === cb) {
      return false
    }
  }
  return true
}

function isComplete(coloring: NodeColoring, puzzle: Puzzle): boolean {
  return puzzle.nodes.every(n => coloring[n.id] !== undefined && coloring[n.id] >= 0)
}

function countColorsUsed(coloring: NodeColoring): number {
  const used = new Set(Object.values(coloring).filter(v => v >= 0))
  return used.size
}

function getConflicts(coloring: NodeColoring, puzzle: Puzzle): Set<number> {
  const conflicted = new Set<number>()
  for (const edge of puzzle.edges) {
    const ca = coloring[edge.from]
    const cb = coloring[edge.to]
    if (ca !== undefined && ca >= 0 && cb !== undefined && cb >= 0 && ca === cb) {
      conflicted.add(edge.from)
      conflicted.add(edge.to)
    }
  }
  return conflicted
}

// SVG Graph Component
function GraphView({
  puzzle,
  coloring,
  onNodeClick,
  showHint,
}: {
  puzzle: Puzzle
  coloring: NodeColoring
  onNodeClick: (id: number) => void
  showHint: boolean
}) {
  const conflicts = getConflicts(coloring, puzzle)
  const svgSize = 400

  return (
    <svg
      viewBox={`0 0 ${svgSize} ${svgSize}`}
      className="graph-svg"
      role="img"
      aria-label="グラフ"
    >
      {/* Edges */}
      {puzzle.edges.map((edge, i) => {
        const from = puzzle.nodes.find(n => n.id === edge.from)!
        const to = puzzle.nodes.find(n => n.id === edge.to)!
        const fromCol = coloring[edge.from]
        const toCol = coloring[edge.to]
        const isConflict = fromCol !== undefined && fromCol >= 0 && toCol !== undefined && toCol >= 0 && fromCol === toCol
        return (
          <line
            key={i}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={isConflict ? '#ef4444' : '#4b5563'}
            strokeWidth={isConflict ? 3 : 1.5}
            strokeDasharray={isConflict ? '5 3' : undefined}
          />
        )
      })}

      {/* Nodes */}
      {puzzle.nodes.map(node => {
        const col = coloring[node.id]
        const hasColor = col !== undefined && col >= 0
        const isConflict = conflicts.has(node.id)
        const color = hasColor ? COLORS[col] : '#374151'
        const strokeColor = isConflict ? '#ef4444' : (hasColor ? '#fff' : '#6b7280')

        return (
          <g
            key={node.id}
            onClick={() => onNodeClick(node.id)}
            style={{ cursor: 'pointer' }}
            role="button"
            aria-label={`ノード ${node.label || node.id}、${hasColor ? COLOR_NAMES[col] : '未塗色'}`}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={showHint && !hasColor ? 18 : 16}
              fill={color}
              stroke={strokeColor}
              strokeWidth={isConflict ? 3 : 2}
              className={`node-circle ${isConflict ? 'conflict' : ''} ${!hasColor ? 'empty' : ''}`}
            />
            {isConflict && (
              <circle
                cx={node.x}
                cy={node.y}
                r={22}
                fill="none"
                stroke="#ef4444"
                strokeWidth={2}
                opacity={0.5}
                className="conflict-ring"
              />
            )}
            <text
              x={node.x}
              y={node.y + 5}
              textAnchor="middle"
              className="node-label"
              fill={hasColor ? '#fff' : '#9ca3af'}
              fontSize={node.label ? 11 : 12}
              fontWeight="600"
            >
              {node.label || node.id + 1}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [currentPuzzleIdx, setCurrentPuzzleIdx] = useState(0)
  const [coloring, setColoring] = useState<NodeColoring>({})
  const [selectedColor, setSelectedColor] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const [showFunFact, setShowFunFact] = useState(false)
  const [filterDiff, setFilterDiff] = useState<0 | 1 | 2 | 3>(0)

  // Sandbox mode
  const [sandboxNodes, setSandboxNodes] = useState<{ id: number; x: number; y: number }[]>([])
  const [sandboxEdges, setSandboxEdges] = useState<{ from: number; to: number }[]>([])
  const [sandboxColoring, setSandboxColoring] = useState<NodeColoring>({})
  const [sandboxSelectedColor, setSandboxSelectedColor] = useState(0)
  const [sandboxEdgeFrom, setSandboxEdgeFrom] = useState<number | null>(null)
  const [sandboxMode, setSandboxMode] = useState<'node' | 'edge' | 'color' | 'delete'>('node')

  const puzzle = puzzles[currentPuzzleIdx]

  const handleNodeClick = useCallback((nodeId: number) => {
    setColoring(prev => {
      const next = { ...prev }
      if (next[nodeId] === selectedColor) {
        next[nodeId] = -1
      } else {
        next[nodeId] = selectedColor
      }
      return next
    })
  }, [selectedColor])

  const colorsUsed = countColorsUsed(coloring)
  const isSolved = isComplete(coloring, puzzle) && isValidColoring(coloring, puzzle)
  const isPerfect = isSolved && colorsUsed === puzzle.chromaticNumber
  const conflicts = getConflicts(coloring, puzzle)

  const goToPuzzle = (idx: number) => {
    setCurrentPuzzleIdx(idx)
    setColoring({})
    setShowHint(false)
    setShowFunFact(false)
    setScreen('puzzle')
  }

  const filteredPuzzles = filterDiff === 0 ? puzzles : puzzles.filter(p => p.difficulty <= filterDiff)

  // Sandbox handlers
  const handleSandboxSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = (e.currentTarget as SVGElement).getBoundingClientRect()
    const scaleX = 400 / rect.width
    const scaleY = 400 / rect.height
    const x = Math.round((e.clientX - rect.left) * scaleX)
    const y = Math.round((e.clientY - rect.top) * scaleY)

    if (sandboxMode === 'node') {
      const newId = sandboxNodes.length > 0 ? Math.max(...sandboxNodes.map(n => n.id)) + 1 : 0
      setSandboxNodes(prev => [...prev, { id: newId, x, y }])
    }
  }

  const handleSandboxNodeClick = (nodeId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    if (sandboxMode === 'edge') {
      if (sandboxEdgeFrom === null) {
        setSandboxEdgeFrom(nodeId)
      } else if (sandboxEdgeFrom !== nodeId) {
        const exists = sandboxEdges.some(
          e => (e.from === sandboxEdgeFrom && e.to === nodeId) || (e.from === nodeId && e.to === sandboxEdgeFrom)
        )
        if (!exists) {
          setSandboxEdges(prev => [...prev, { from: sandboxEdgeFrom, to: nodeId }])
        }
        setSandboxEdgeFrom(null)
      } else {
        setSandboxEdgeFrom(null)
      }
    } else if (sandboxMode === 'color') {
      setSandboxColoring(prev => ({
        ...prev,
        [nodeId]: prev[nodeId] === sandboxSelectedColor ? -1 : sandboxSelectedColor
      }))
    } else if (sandboxMode === 'delete') {
      setSandboxNodes(prev => prev.filter(n => n.id !== nodeId))
      setSandboxEdges(prev => prev.filter(e => e.from !== nodeId && e.to !== nodeId))
      setSandboxColoring(prev => { const next = { ...prev }; delete next[nodeId]; return next })
    }
  }

  const sandboxConflicts = (() => {
    const c = new Set<number>()
    for (const edge of sandboxEdges) {
      const ca = sandboxColoring[edge.from]
      const cb = sandboxColoring[edge.to]
      if (ca !== undefined && ca >= 0 && cb !== undefined && cb >= 0 && ca === cb) {
        c.add(edge.from); c.add(edge.to)
      }
    }
    return c
  })()

  const sandboxColorsUsed = countColorsUsed(sandboxColoring)
  const sandboxIsValid = sandboxConflicts.size === 0 && sandboxNodes.every(n => sandboxColoring[n.id] !== undefined && sandboxColoring[n.id] >= 0)

  if (screen === 'sandbox') {
    return (
      <div className="app">
        <div className="sandbox-view">
          <div className="sandbox-header">
            <button className="back-btn" onClick={() => setScreen('home')}>← ホームへ</button>
            <h2>サンドボックス</h2>
            <p>自分でグラフを描いて彩色実験</p>
          </div>

          <div className="sandbox-tools">
            <div className="tool-group">
              {(['node', 'edge', 'color', 'delete'] as const).map(m => (
                <button
                  key={m}
                  className={`tool-btn ${sandboxMode === m ? 'active' : ''}`}
                  onClick={() => { setSandboxMode(m); setSandboxEdgeFrom(null) }}
                >
                  {m === 'node' ? '○ ノード追加' :
                   m === 'edge' ? '— 辺を引く' :
                   m === 'color' ? '🎨 色を塗る' : '× 削除'}
                </button>
              ))}
            </div>
            {sandboxMode === 'color' && (
              <div className="color-picker-row">
                {COLORS.slice(0, 6).map((c, i) => (
                  <button
                    key={i}
                    className={`color-swatch ${sandboxSelectedColor === i ? 'selected' : ''}`}
                    style={{ background: c }}
                    onClick={() => setSandboxSelectedColor(i)}
                    aria-label={COLOR_NAMES[i]}
                  />
                ))}
              </div>
            )}
            {sandboxMode === 'edge' && sandboxEdgeFrom !== null && (
              <div className="edge-hint">ノード {sandboxEdgeFrom + 1} から辺を引きます。接続先を選択してください</div>
            )}
          </div>

          <div className="sandbox-canvas">
            <svg
              viewBox="0 0 400 400"
              className="graph-svg sandbox-svg"
              onClick={handleSandboxSvgClick}
            >
              {sandboxEdges.map((edge, i) => {
                const from = sandboxNodes.find(n => n.id === edge.from)!
                const to = sandboxNodes.find(n => n.id === edge.to)!
                const ca = sandboxColoring[edge.from]
                const cb = sandboxColoring[edge.to]
                const isConflict = ca !== undefined && ca >= 0 && cb !== undefined && cb >= 0 && ca === cb
                if (!from || !to) return null
                return (
                  <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke={isConflict ? '#ef4444' : '#4b5563'}
                    strokeWidth={isConflict ? 3 : 1.5} />
                )
              })}
              {sandboxNodes.map(node => {
                const col = sandboxColoring[node.id]
                const hasColor = col !== undefined && col >= 0
                const isConflict = sandboxConflicts.has(node.id)
                const isEdgeSrc = sandboxEdgeFrom === node.id
                return (
                  <g key={node.id} onClick={e => handleSandboxNodeClick(node.id, e)} style={{ cursor: 'pointer' }}>
                    <circle cx={node.x} cy={node.y} r={18}
                      fill={hasColor ? COLORS[col] : '#374151'}
                      stroke={isEdgeSrc ? '#f59e0b' : isConflict ? '#ef4444' : '#6b7280'}
                      strokeWidth={isEdgeSrc || isConflict ? 3 : 2}
                    />
                    <text x={node.x} y={node.y + 5} textAnchor="middle" fill="#fff" fontSize={11} fontWeight="600">
                      {node.id + 1}
                    </text>
                  </g>
                )
              })}
              {sandboxNodes.length === 0 && (
                <text x="200" y="200" textAnchor="middle" fill="#4b5563" fontSize={14}>
                  クリックしてノードを追加
                </text>
              )}
            </svg>
          </div>

          <div className="sandbox-stats">
            <div className="sb-stat">
              <span className="sb-label">ノード数</span>
              <span className="sb-val">{sandboxNodes.length}</span>
            </div>
            <div className="sb-stat">
              <span className="sb-label">辺の数</span>
              <span className="sb-val">{sandboxEdges.length}</span>
            </div>
            <div className="sb-stat">
              <span className="sb-label">使用色数</span>
              <span className="sb-val" style={{ color: sandboxIsValid ? '#22c55e' : '#e5e7eb' }}>
                {sandboxColorsUsed}
              </span>
            </div>
            <div className="sb-stat">
              <span className="sb-label">状態</span>
              <span className="sb-val" style={{ color: sandboxIsValid ? '#22c55e' : sandboxConflicts.size > 0 ? '#ef4444' : '#9ca3af' }}>
                {sandboxIsValid ? '✓ 完成！' : sandboxConflicts.size > 0 ? '✗ 競合あり' : '塗り中'}
              </span>
            </div>
          </div>

          <button className="btn-reset" onClick={() => {
            setSandboxNodes([]); setSandboxEdges([]); setSandboxColoring({})
          }}>リセット</button>
        </div>
      </div>
    )
  }

  if (screen === 'puzzle') {
    const numColors = Math.max(puzzle.chromaticNumber + 1, 4)

    return (
      <div className="app">
        <div className="puzzle-view">
          <div className="puzzle-header">
            <button className="back-btn" onClick={() => setScreen('home')}>← 一覧へ</button>
            <div className="puzzle-title-row">
              <span className={`diff-badge diff-${puzzle.difficulty}`}>{'★'.repeat(puzzle.difficulty)}</span>
              <h2>{puzzle.title}</h2>
              {completed.has(puzzle.id) && <span className="solved-badge">✓ クリア済</span>}
            </div>
            <p className="puzzle-desc">{puzzle.description}</p>
          </div>

          <div className="puzzle-main">
            <div className="graph-container">
              <GraphView
                puzzle={puzzle}
                coloring={coloring}
                onNodeClick={(id) => {
                  handleNodeClick(id)
                  // Check solve
                  setTimeout(() => {
                    setColoring(prev => {
                      if (isComplete(prev, puzzle) && isValidColoring(prev, puzzle)) {
                        setCompleted(c => new Set([...c, puzzle.id]))
                      }
                      return prev
                    })
                  }, 10)
                }}
                showHint={showHint}
              />
            </div>

            <div className="puzzle-controls">
              <div className="color-palette">
                <div className="palette-label">使用する色を選択</div>
                <div className="palette-row">
                  {COLORS.slice(0, numColors).map((c, i) => (
                    <button
                      key={i}
                      className={`palette-btn ${selectedColor === i ? 'selected' : ''}`}
                      style={{ '--node-color': c } as React.CSSProperties}
                      onClick={() => setSelectedColor(i)}
                      aria-label={COLOR_NAMES[i]}
                    >
                      <span className="pb-dot" style={{ background: c }} />
                      <span className="pb-name">{COLOR_NAMES[i]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="puzzle-info-row">
                <div className="info-box">
                  <span className="ib-label">使用色数</span>
                  <span className="ib-val" style={{ color: isSolved ? (isPerfect ? '#f59e0b' : '#22c55e') : '#e5e7eb' }}>
                    {colorsUsed > 0 ? colorsUsed : '-'}
                  </span>
                </div>
                <div className="info-box">
                  <span className="ib-label">最少色数</span>
                  <span className="ib-val">{isSolved ? puzzle.chromaticNumber : '?'}</span>
                </div>
                <div className="info-box">
                  <span className="ib-label">競合</span>
                  <span className="ib-val" style={{ color: conflicts.size > 0 ? '#ef4444' : '#22c55e' }}>
                    {conflicts.size > 0 ? `${conflicts.size / 2 | 0}辺` : '0'}
                  </span>
                </div>
              </div>

              {isSolved && (
                <div className={`solved-panel ${isPerfect ? 'perfect' : 'good'}`}>
                  <div className="sp-title">{isPerfect ? '🏆 最少色数で達成！' : '✓ クリア！'}</div>
                  {isPerfect ? (
                    <p>彩色数 <strong>{puzzle.chromaticNumber}</strong> での最適解です！</p>
                  ) : (
                    <p>正しく塗れています。最少色数 <strong>{puzzle.chromaticNumber}</strong> に挑戦してみましょう。</p>
                  )}
                  <button className="fun-fact-btn" onClick={() => setShowFunFact(f => !f)}>
                    {showFunFact ? '▼ 豆知識を隠す' : '▶ このグラフの豆知識'}
                  </button>
                  {showFunFact && (
                    <div className="fun-fact-box">
                      <p>{puzzle.funFact}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="puzzle-actions">
                <button className="btn-hint" onClick={() => setShowHint(h => !h)}>
                  {showHint ? 'ヒントを隠す' : 'ヒントを見る'}
                </button>
                <button className="btn-reset" onClick={() => { setColoring({}) }}>
                  リセット
                </button>
              </div>

              {showHint && (
                <div className="hint-box">
                  <p>{puzzle.hint}</p>
                </div>
              )}

              <div className="puzzle-nav">
                {currentPuzzleIdx > 0 && (
                  <button className="nav-btn prev" onClick={() => goToPuzzle(currentPuzzleIdx - 1)}>
                    ← 前の問題
                  </button>
                )}
                {currentPuzzleIdx < puzzles.length - 1 && (
                  <button className="nav-btn next" onClick={() => goToPuzzle(currentPuzzleIdx + 1)}>
                    次の問題 →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Home
  return (
    <div className="app">
      <div className="home-view">
        <div className="home-hero">
          <div className="hero-icon">🎨</div>
          <h1>グラフ彩色パズル</h1>
          <p className="hero-sub">隣接するノードを違う色で塗り、最少色数を見つけよ</p>
        </div>

        <div className="four-color-banner">
          <strong>4色定理</strong>：任意の平面グラフは4色以内で彩色できる
        </div>

        <div className="filter-row">
          <span className="filter-label">難易度：</span>
          {([0, 1, 2, 3] as const).map(d => (
            <button
              key={d}
              className={`diff-filter-btn ${filterDiff === d ? 'active' : ''}`}
              onClick={() => setFilterDiff(d)}
            >
              {d === 0 ? 'すべて' : d === 1 ? '★' : d === 2 ? '★★' : '★★★'}
            </button>
          ))}
          <span className="filter-count">{filteredPuzzles.length}問</span>
        </div>

        <div className="puzzle-grid">
          {filteredPuzzles.map((p) => {
            const idx = puzzles.indexOf(p)
            const isClear = completed.has(p.id)
            return (
              <div
                key={p.id}
                className={`puzzle-card ${isClear ? 'cleared' : ''}`}
                onClick={() => goToPuzzle(idx)}
              >
                <div className="pc-top">
                  <span className={`diff-badge diff-${p.difficulty}`}>{'★'.repeat(p.difficulty)}</span>
                  {isClear && <span className="pc-clear">✓ クリア</span>}
                </div>
                <div className="pc-title">{p.title}</div>
                <div className="pc-info">
                  <span>{p.nodes.length}ノード</span>
                  <span>{p.edges.length}辺</span>
                  {isClear && <span className="pc-chr">彩色数: {p.chromaticNumber}</span>}
                  {!isClear && <span className="pc-chr-hidden">彩色数: ?</span>}
                </div>
              </div>
            )
          })}
        </div>

        <button className="btn-sandbox" onClick={() => setScreen('sandbox')}>
          🧪 サンドボックス（自分でグラフを描く）
        </button>

        <div className="home-stats-row">
          <div className="hs-item">
            <div className="hs-num">{puzzles.length}</div>
            <div className="hs-label">収録問題</div>
          </div>
          <div className="hs-item">
            <div className="hs-num">{completed.size}</div>
            <div className="hs-label">クリア済</div>
          </div>
          <div className="hs-item">
            <div className="hs-num">4</div>
            <div className="hs-label">最大必要色数</div>
          </div>
        </div>
      </div>
    </div>
  )
}
