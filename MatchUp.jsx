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

function buildSet() {
  const picked = shuffle(words).slice(0, SET_SIZE)
  return {
    left: shuffle(picked.map((w) => ({ id: w.id, text: w.phrase }))),
    right: shuffle(picked.map((w) => ({ id: w.id, text: w.translation }))),
  }
}

export default function MatchUp({ onBack }) {
  const [set, setSet] = useState(buildSet)
  const [selectedLeft, setSelectedLeft] = useState(null)
  const [selectedRight, setSelectedRight] = useState(null)
  const [solved, setSolved] = useState([])
  const [shake, setShake] = useState(false)

  const pickLeft = (id) => {
    if (solved.includes(id)) return
    setSelectedLeft(id)
    if (selectedRight) evaluate(id, selectedRight)
  }

  const pickRight = (id) => {
    if (solved.includes(id)) return
    setSelectedRight(id)
    if (selectedLeft) evaluate(selectedLeft, id)
  }

  const evaluate = (leftId, rightId) => {
    if (leftId === rightId) {
      setSolved((s) => [...s, leftId])
      setSelectedLeft(null)
      setSelectedRight(null)
    } else {
      setShake(true)
      setTimeout(() => {
        setShake(false)
        setSelectedLeft(null)
        setSelectedRight(null)
      }, 500)
    }
  }

  const reset = () => {
    setSet(buildSet())
    setSolved([])
    setSelectedLeft(null)
    setSelectedRight(null)
  }

  const done = solved.length === SET_SIZE

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Match up
      </h2>
      <p className="hero-desc" style={{ marginBottom: 10 }}>
        Соедини английские фразы с переводом.
      </p>
      <p className="score-line">{solved.length} / {SET_SIZE} пар найдено</p>

      <div className="match-grid">
        {set.left.map((item) => (
          <button
            key={`l-${item.id}`}
            className={`match-item ${solved.includes(item.id) ? 'solved' : ''} ${
              selectedLeft === item.id ? 'selected' : ''
            }`}
            onClick={() => pickLeft(item.id)}
            disabled={solved.includes(item.id)}
          >
            {item.text}
          </button>
        ))}
        {set.right.map((item) => (
          <button
            key={`r-${item.id}`}
            className={`match-item ${solved.includes(item.id) ? 'solved' : ''} ${
              selectedRight === item.id ? 'selected' : ''
            }`}
            onClick={() => pickRight(item.id)}
            disabled={solved.includes(item.id)}
          >
            {item.text}
          </button>
        ))}
      </div>

      {shake && (
        <div className="toast wrong">Не совпадает, попробуй ещё раз</div>
      )}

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
