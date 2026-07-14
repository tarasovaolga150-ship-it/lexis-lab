import { useState } from 'react'
import { words } from '../../data/words'

const FACES = ['word', 'translation', 'example']

export default function Flashcards({ onBack }) {
  const [index, setIndex] = useState(0)
  const [faceIndex, setFaceIndex] = useState(0)
  const card = words[index]
  const face = FACES[faceIndex]

  const next = () => {
    setFaceIndex(0)
    setIndex((i) => (i + 1) % words.length)
  }

  const prev = () => {
    setFaceIndex(0)
    setIndex((i) => (i - 1 + words.length) % words.length)
  }

  const flip = () => setFaceIndex((f) => (f + 1) % FACES.length)

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Flash cards
      </h2>
      <p className="hero-desc" style={{ marginBottom: 16 }}>
        Нажми на карточку, чтобы перевернуть: слово → перевод → пример.
      </p>

      <p className="flash-counter">
        {index + 1} / {words.length}
      </p>

      <div className="flash-wrap">
        <div className="flash-card" onClick={flip}>
          {face === 'word' && (
            <div>
              <span className="flash-face-label">Слово</span>
              <div className="flash-word">{card.phrase}</div>
            </div>
          )}
          {face === 'translation' && (
            <div>
              <span className="flash-face-label">Перевод</span>
              <div className="flash-word">{card.translation}</div>
            </div>
          )}
          {face === 'example' && (
            <div>
              <span className="flash-face-label">Пример</span>
              <div className="flash-sub">{card.example}</div>
            </div>
          )}
        </div>
      </div>

      <div className="action-row">
        <button className="btn" onClick={prev}>← Назад</button>
        <button className="btn btn-primary" onClick={next}>Дальше →</button>
      </div>
    </div>
  )
}
