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

function cleanSentence(s) {
  return s.replace(/[.?!]$/, '')
}

function makeRound(word) {
  const tokens = cleanSentence(word.example).split(' ')
  return { word, tokens, bank: shuffle(tokens.map((t, i) => ({ t, key: `${t}-${i}` }))) }
}

export default function Unjumble({ onBack }) {
  const [pool] = useState(() => shuffle(words))
  const [poolIndex, setPoolIndex] = useState(0)
  const [round, setRound] = useState(() => makeRound(pool[0]))
  const [placed, setPlaced] = useState([])
  const [toast, setToast] = useState(null)

  const remaining = round.bank.filter((b) => !placed.find((p) => p.key === b.key))

  const place = (item) => setPlaced((p) => [...p, item])
  const unplace = (key) => setPlaced((p) => p.filter((x) => x.key !== key))

  const clear = () => setPlaced([])

  const newSentence = () => {
    const nextIndex = (poolIndex + 1) % pool.length
    setPoolIndex(nextIndex)
    setRound(makeRound(pool[nextIndex]))
    setPlaced([])
    setToast(null)
  }

  const check = () => {
    const answer = placed.map((p) => p.t).join(' ')
    const correct = answer === round.tokens.join(' ')
    setToast(correct ? 'correct' : 'wrong')
    setTimeout(() => setToast(null), 1400)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Unjumble
      </h2>
      <p className="hero-desc" style={{ marginBottom: 18 }}>
        Нажимай слова в правильном порядке. Потом проверь предложение.
      </p>

      <div className="clue-box">
        <strong>Translation / clue:</strong> {round.word.translation}
      </div>

      <div className="answer-slot">
        {placed.map((p) => (
          <button key={p.key} className="chip" onClick={() => unplace(p.key)}>
            {p.t}
          </button>
        ))}
      </div>

      <div className="word-bank">
        {remaining.map((b) => (
          <button key={b.key} className="chip" onClick={() => place(b)}>
            {b.t}
          </button>
        ))}
      </div>

      <div className="action-row" style={{ marginBottom: 12 }}>
        <button className="btn btn-primary" onClick={check} disabled={placed.length === 0}>
          Проверить
        </button>
        <button className="btn" onClick={clear}>Очистить</button>
      </div>
      <button className="btn" onClick={newSentence}>Новое предложение</button>

      {toast && (
        <div className={`toast ${toast === 'wrong' ? 'wrong' : ''}`}>
          {toast === 'correct' ? 'Верно!' : 'Неверно, попробуй ещё раз'}
        </div>
      )}
    </div>
  )
}
