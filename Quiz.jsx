import { useMemo, useState } from 'react'
import { words } from '../../data/words'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildRound(order) {
  return order.map((w) => {
    const wrongPool = words.filter((x) => x.id !== w.id)
    const wrongs = shuffle(wrongPool).slice(0, 3).map((x) => x.translation)
    const options = shuffle([w.translation, ...wrongs])
    return { word: w, options }
  })
}

export default function Quiz({ onBack }) {
  const [order] = useState(() => shuffle(words))
  const [rounds] = useState(() => buildRound(order))
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)

  const round = rounds[step]
  const finished = step >= rounds.length

  const choose = (opt) => {
    if (selected) return
    setSelected(opt)
    if (opt === round.word.translation) setScore((s) => s + 1)
  }

  const next = () => {
    setSelected(null)
    setStep((s) => s + 1)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Quiz
      </h2>

      {!finished ? (
        <>
          <span className="game-progress">Вопрос {step + 1} / {rounds.length}</span>
          <p className="quiz-question">Как переводится «{round.word.phrase}»?</p>
          <div className="quiz-options">
            {round.options.map((opt) => {
              let cls = 'quiz-option'
              if (selected) {
                if (opt === round.word.translation) cls += ' correct'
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
            <button className="btn btn-primary" onClick={next}>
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
