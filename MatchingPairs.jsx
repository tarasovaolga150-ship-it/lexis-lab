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

function buildDeck() {
  const picked = shuffle(words).slice(0, SET_SIZE)
  const cards = picked.flatMap((w) => [
    { id: w.id, text: w.phrase, key: `${w.id}-en` },
    { id: w.id, text: w.translation, key: `${w.id}-ru` },
  ])
  return shuffle(cards)
}

export default function MatchingPairs({ onBack }) {
  const [deck, setDeck] = useState(buildDeck)
  const [flipped, setFlipped] = useState([])
  const [solved, setSolved] = useState([])
  const [moves, setMoves] = useState(0)
  const [busy, setBusy] = useState(false)

  const done = solved.length === SET_SIZE

  const flip = (card) => {
    if (busy || flipped.includes(card.key) || solved.includes(card.id)) return
    const newFlipped = [...flipped, card.key]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setBusy(true)
      setMoves((m) => m + 1)
      const [k1, k2] = newFlipped
      const c1 = deck.find((c) => c.key === k1)
      const c2 = deck.find((c) => c.key === k2)
      if (c1.id === c2.id && c1.key !== c2.key) {
        setTimeout(() => {
          setSolved((s) => [...s, c1.id])
          setFlipped([])
          setBusy(false)
        }, 500)
      } else {
        setTimeout(() => {
          setFlipped([])
          setBusy(false)
        }, 700)
      }
    }
  }

  const reset = () => {
    setDeck(buildDeck())
    setFlipped([])
    setSolved([])
    setMoves(0)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Matching pairs
      </h2>
      <p className="hero-desc" style={{ marginBottom: 10 }}>
        Найди все одинаковые пары карточек.
      </p>
      <p className="score-line">{solved.length} / {SET_SIZE} пар · {moves} ходов</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          marginBottom: 20,
        }}
      >
        {deck.map((card) => {
          const isFlipped = flipped.includes(card.key) || solved.includes(card.id)
          return (
            <button
              key={card.key}
              onClick={() => flip(card)}
              style={{
                minHeight: 74,
                borderRadius: 14,
                border: '1.5px solid var(--tan-border)',
                background: solved.includes(card.id)
                  ? '#DCEBD2'
                  : isFlipped
                  ? 'var(--blush)'
                  : 'var(--white)',
                fontSize: isFlipped ? 12.5 : 20,
                fontWeight: 700,
                padding: 8,
                color: 'var(--ink)',
              }}
            >
              {isFlipped ? card.text : '?'}
            </button>
          )
        })}
      </div>

      {done && (
        <div className="empty-state" style={{ padding: '10px 0 20px' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--ink)' }}>
            Готово за {moves} ходов!
          </p>
        </div>
      )}

      <button className="btn btn-primary" onClick={reset}>
        {done ? 'Новая игра' : 'Начать заново'}
      </button>
    </div>
  )
}
