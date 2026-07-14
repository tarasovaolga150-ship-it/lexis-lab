import { useState } from 'react'
import { words, categories } from '../../data/words'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const ROUND_SIZE = 8

export default function GroupSort({ onBack }) {
  const [queue, setQueue] = useState(() => shuffle(words).slice(0, ROUND_SIZE))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null)

  const current = queue[index]
  const finished = index >= queue.length
  const roundCategories = [...new Set(queue.map((w) => w.category))]

  const choose = (cat) => {
    if (feedback) return
    const correct = cat === current.category
    if (correct) setScore((s) => s + 1)
    setFeedback(correct ? 'correct' : 'wrong')
    setTimeout(() => {
      setFeedback(null)
      setIndex((i) => i + 1)
    }, 700)
  }

  const restart = () => {
    setQueue(shuffle(words).slice(0, ROUND_SIZE))
    setIndex(0)
    setScore(0)
    setFeedback(null)
  }

  return (
    <div className="screen">
      <button className="topbar-back" onClick={onBack} style={{ marginBottom: 18 }}>
        ← К заданиям
      </button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 6px' }}>
        Group sort
      </h2>
      <p className="hero-desc" style={{ marginBottom: 18 }}>
        Разложи слова по категориям.
      </p>

      {!finished ? (
        <>
          <span className="game-progress">{index + 1} / {queue.length}</span>
          <div className="clue-box" style={{ textAlign: 'center' }}>
            <p className="flash-word" style={{ marginBottom: 4 }}>{current.phrase}</p>
            <p className="flash-sub" style={{ margin: 0 }}>{current.translation}</p>
          </div>
          <div className="task-grid">
            {categories.map((cat) => {
              let cls = 'quiz-option'
              if (feedback && cat === current.category) cls += ' correct'
              else if (feedback === 'wrong' && cat === current.category) cls += ' correct'
              return (
                <button key={cat} className={cls} onClick={() => choose(cat)} disabled={!!feedback}>
                  {cat}
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 40, color: 'var(--ink)' }}>
            {score} / {queue.length}
          </p>
          <p style={{ marginBottom: 20 }}>Правильно разложено</p>
          <button className="btn btn-primary" onClick={restart}>Ещё раз</button>
        </div>
      )}
    </div>
  )
}
