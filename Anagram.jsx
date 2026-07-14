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

function keyword(word) {
  return word.phrase
    .split(' ')
    .filter((w) => w.length > 2)
    .sort((a, b) => b.length - a.length)[0]
    .toLowerCase()
}

function makeRound(word) {
  const kw = keyword(word)
  let letters
  do {
    letters = shuffle(kw.split('').map((l, i) => ({ l, key: `${l}-${i}` })))
  } while (letters.map((x) => x.l).join('') === kw)
  return { word, kw, letters }
}

export default function Anagram({ onBack }) {
  const [pool] = useState(() => shuffle(words))
  const [pi, setPi] = useState(0)
  const [round, setRound] = useState(() => makeRound(pool[0]))
  const [placed, setPlaced] = useState([])
  const [toast, setToast] = useState(null)

  const remaining = round.letters.filter((b) => !placed.find((p) => p.key === b.key))

  const check = () => {
    const answer = placed.map((p) => p.l).join('')
    const ok = answer === round.kw
    setToast(ok ? 'ok' : 'no')
    setTimeout(() => setToast(null), 1300)
  }

  const nextWord = () => {
    const ni = (pi + 1) % pool.length
    setPi(ni)
    setRound(makeRound(pool[ni]))
    setPlaced([])
    setToast(null)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Anagram
      </h2>
      <p className="hero-desc" style={{ marginBottom: 18 }}>
        Собери слово из букв.
      </p>

      <div className="clue-box">
        <strong>Подсказка:</strong> {round.word.translation} — «{round.word.phrase}»
      </div>

      <div className="answer-slot">
        {placed.map((p) => (
          <button key={p.key} className="chip" onClick={() => setPlaced((pl) => pl.filter((x) => x.key !== p.key))}>
            {p.l}
          </button>
        ))}
      </div>

      <div className="word-bank">
        {remaining.map((b) => (
          <button key={b.key} className="chip" onClick={() => setPlaced((pl) => [...pl, b])}>
            {b.l}
          </button>
        ))}
      </div>

      <div className="action-row" style={{ marginBottom: 12 }}>
        <button className="btn btn-primary" onClick={check} disabled={placed.length === 0}>
          Проверить
        </button>
        <button className="btn" onClick={() => setPlaced([])}>Очистить</button>
      </div>
      <button className="btn" onClick={nextWord}>Новое слово</button>

      {toast && (
        <div className={`toast ${toast === 'no' ? 'wrong' : ''}`}>
          {toast === 'ok' ? 'Верно!' : 'Неверно, попробуй ещё раз'}
        </div>
      )}
    </div>
  )
}
