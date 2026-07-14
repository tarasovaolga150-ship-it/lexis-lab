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

function maskExample(word) {
  const re = new RegExp(word.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
  if (re.test(word.example)) {
    return word.example.replace(re, '_____')
  }
  return `_____ — ${word.example}`
}

function buildRound(order) {
  return order.map((w) => {
    const wrongs = shuffle(words.filter((x) => x.id !== w.id)).slice(0, 3).map((x) => x.phrase)
    return { word: w, masked: maskExample(w), options: shuffle([w.phrase, ...wrongs]) }
  })
}

export default function CompleteSentence({ onBack }) {
  const [rounds] = useState(() => buildRound(shuffle(words)))
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const finished = step >= rounds.length
  const round = rounds[step]

  const choose = (opt) => {
    if (selected) return
    setSelected(opt)
    if (opt === round.word.phrase) setScore((s) => s + 1)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Complete the sentence
      </h2>
      <p className="hero-desc" style={{ marginBottom: 18 }}>
        Вставь подходящую фразу в пропуск.
      </p>

      {!finished ? (
        <>
          <span className="game-progress">{step + 1} / {rounds.length}</span>
          <div className="clue-box">{round.masked}</div>
          <div className="quiz-options">
            {round.options.map((opt) => {
              let cls = 'quiz-option'
              if (selected) {
                if (opt === round.word.phrase) cls += ' correct'
                else if (opt === selected) cls += ' wrong'
              }
              return (
                <button key={opt} className={cls} onClick={() => choose(opt)}>
                  {opt}
                </button>
              )
            })}
          </div>
          {selected && (
            <button className="btn btn-primary" onClick={() => { setSelected(null); setStep((s) => s + 1) }}>
              {step + 1 < rounds.length ? 'Дальше' : 'Результат'}
            </button>
          )}
        </>
      ) : (
        <div className="empty-state">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 40, color: 'var(--ink)' }}>
            {score} / {rounds.length}
          </p>
          <p style={{ marginBottom: 20 }}>Правильных ответов</p>
          <button className="btn btn-primary" onClick={onBack}>К заданиям</button>
        </div>
      )}
    </div>
  )
}
