import { useState } from 'react'
import { words } from '../../data/words'

const SET_SIZE = 6

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildGrid() {
  const picked = shuffle(words).slice(0, SET_SIZE)
  const items = picked.flatMap((w) => [
    { id: w.id, text: w.phrase, key: `${w.id}-en` },
    { id: w.id, text: w.translation, key: `${w.id}-ru` },
  ])
  return shuffle(items)
}

export default function FindMatch({ onBack }) {
  const [grid, setGrid] = useState(buildGrid)
  const [selected, setSelected] = useState(null)
  const [solved, setSolved] = useState([])
  const [shake, setShake] = useState(null)

  const done = solved.length === SET_SIZE

  const pick = (item) => {
    if (solved.includes(item.id)) return
    if (!selected) {
      setSelected(item)
      return
    }
    if (selected.key === item.key) return
    if (selected.id === item.id) {
      setSolved((s) => [...s, item.id])
      setSelected(null)
    } else {
      setShake([selected.key, item.key])
      setTimeout(() => {
        setShake(null)
        setSelected(null)
      }, 500)
    }
  }

  const reset = () => {
    setGrid(buildGrid())
    setSolved([])
    setSelected(null)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Find the match
      </h2>
      <p className="hero-desc" style={{ marginBottom: 10 }}>
        Найди пары: слово + значение.
      </p>
      <p className="score-line">{solved.length} / {SET_SIZE} пар найдено</p>

      <div className="match-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {grid.map((item) => {
          const isSolved = solved.includes(item.id)
          const isSelected = selected?.key === item.key
          const isShaking = shake?.includes(item.key)
          return (
            <button
              key={item.key}
              className={`match-item ${isSolved ? 'solved' : ''} ${isSelected ? 'selected' : ''} ${
                isShaking ? 'selected' : ''
              }`}
              disabled={isSolved}
              onClick={() => pick(item)}
            >
              {item.text}
            </button>
          )
        })}
      </div>

      {done && (
        <div className="empty-state" style={{ padding: '20px 0' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--ink)' }}>
            Отлично!
          </p>
        </div>
      )}

      <button className="btn btn-primary" onClick={reset}>
        {done ? 'Новый набор' : 'Перемешать заново'}
      </button>
    </div>
  )
}
