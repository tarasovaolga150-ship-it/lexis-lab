import { useState } from 'react'
import { words } from '../../data/words'

const BOX_COUNT = 9
const TASK_TYPES = ['Переведи', 'Составь предложение', 'Произнеси вслух', 'Объясни значение']

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildBoxes() {
  const pickedWords = shuffle(words)
  return Array.from({ length: BOX_COUNT }, (_, i) => ({
    id: i,
    word: pickedWords[i % pickedWords.length],
    task: TASK_TYPES[Math.floor(Math.random() * TASK_TYPES.length)],
  }))
}

export default function OpenBox({ onBack }) {
  const [boxes, setBoxes] = useState(buildBoxes)
  const [opened, setOpened] = useState([])
  const [active, setActive] = useState(null)

  const openBox = (box) => {
    if (opened.includes(box.id)) return
    setOpened((o) => [...o, box.id])
    setActive(box)
  }

  const reset = () => {
    setBoxes(buildBoxes())
    setOpened([])
    setActive(null)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Open the box
      </h2>
      <p className="hero-desc" style={{ marginBottom: 18 }}>
        Открой коробку и выполни задание, которое там найдёшь.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          marginBottom: 20,
        }}
      >
        {boxes.map((box) => {
          const isOpen = opened.includes(box.id)
          return (
            <button
              key={box.id}
              onClick={() => openBox(box)}
              disabled={isOpen}
              style={{
                aspectRatio: '1',
                borderRadius: 16,
                border: '1.5px solid var(--tan-border)',
                background: isOpen ? '#DCEBD2' : 'var(--white)',
                fontSize: 24,
                fontWeight: 800,
                color: isOpen ? 'var(--olive-dark)' : 'var(--ink)',
              }}
            >
              {isOpen ? '✓' : box.id + 1}
            </button>
          )
        })}
      </div>

      {active && (
        <div className="game-panel" style={{ textAlign: 'center' }}>
          <p className="tag-pill" style={{ marginBottom: 12 }}>{active.task}</p>
          <p className="flash-word" style={{ marginBottom: 6 }}>{active.word.phrase}</p>
          <p className="flash-sub">{active.word.translation}</p>
        </div>
      )}

      {opened.length === BOX_COUNT && (
        <button className="btn btn-primary" onClick={reset} style={{ marginTop: 16 }}>
          Новый набор коробок
        </button>
      )}
    </div>
  )
}
