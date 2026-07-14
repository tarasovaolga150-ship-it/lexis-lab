import { useState } from 'react'
import { words } from '../../data/words'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SpeakingCards({ onBack }) {
  const [deck, setDeck] = useState(() => shuffle(words))
  const [index, setIndex] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const card = deck[index]

  const next = () => {
    setShowHint(false)
    if (index + 1 >= deck.length) {
      setDeck(shuffle(words))
      setIndex(0)
    } else {
      setIndex((i) => i + 1)
    }
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Speaking cards
      </h2>
      <p className="hero-desc" style={{ marginBottom: 16 }}>
        Произнеси фразу вслух и составь с ней своё предложение. Нажми на карточку, если нужна подсказка.
      </p>
      <p className="flash-counter">Карточка {index + 1} / {deck.length}</p>

      <div className="flash-wrap">
        <div className="flash-card" onClick={() => setShowHint((h) => !h)}>
          <div>
            <span className="flash-face-label">Скажи вслух</span>
            <div className="flash-word">{card.phrase}</div>
            {showHint && <div className="flash-sub">{card.translation} · {card.example}</div>}
          </div>
        </div>
      </div>

      <button className="btn btn-primary" onClick={next}>Следующая карточка →</button>
    </div>
  )
}
