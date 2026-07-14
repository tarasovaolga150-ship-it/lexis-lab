import { useState } from 'react'
import { words } from '../../data/words'

const TASK_TYPES = [
  'Переведи фразу',
  'Составь своё предложение',
  'Произнеси вслух',
  'Объясни значение своими словами',
  'Назови похожее слово',
  'Используй в вопросе',
]

export default function SpinWheel({ onBack }) {
  const [result, setResult] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    setResult(null)
    const extraTurns = 4 + Math.random() * 2
    setRotation((r) => r + 360 * extraTurns)
    setTimeout(() => {
      const word = words[Math.floor(Math.random() * words.length)]
      const task = TASK_TYPES[Math.floor(Math.random() * TASK_TYPES.length)]
      setResult({ word, task })
      setSpinning(false)
    }, 900)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Spin the wheel
      </h2>
      <p className="hero-desc" style={{ marginBottom: 20 }}>
        Крути колесо — получишь слово и мини-задание к нему.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: '50%',
            background:
              'conic-gradient(var(--olive) 0deg 60deg, var(--blush) 60deg 120deg, var(--rose) 120deg 180deg, var(--tag-bg) 180deg 240deg, var(--olive) 240deg 300deg, var(--blush) 300deg 360deg)',
            border: '4px solid var(--white)',
            boxShadow: 'var(--shadow-card)',
            transition: 'transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1)',
            transform: `rotate(${rotation}deg)`,
          }}
        />
      </div>

      <button className="btn btn-primary" onClick={spin} disabled={spinning}>
        {spinning ? 'Крутится…' : 'Крутить колесо'}
      </button>

      {result && (
        <div className="game-panel" style={{ marginTop: 18, textAlign: 'center' }}>
          <p className="tag-pill" style={{ marginBottom: 12 }}>{result.task}</p>
          <p className="flash-word" style={{ marginBottom: 6 }}>{result.word.phrase}</p>
          <p className="flash-sub">{result.word.translation}</p>
        </div>
      )}
    </div>
  )
}
