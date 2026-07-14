import { words } from '../data/words'

export default function Home({ onNavigate }) {
  return (
    <div className="screen">
      <div className="eyebrow">A2 VOCABULARY · {words.length} СЛОВ · 12 ИНТЕРАКТИВНОСТЕЙ</div>
      <h1 className="hero-title">Lexis Lab</h1>
      <p className="hero-desc">
        Отрабатываем слова разными способами: перевод, пример, вопрос, порядок слов, категории и произношение.
      </p>

      <button className="btn btn-primary" onClick={() => onNavigate('tasks')}>
        Выбрать задание
      </button>
      <button className="btn" onClick={() => onNavigate('vocabulary')}>
        Словарь + примеры
      </button>

      <div className="hero-card">
        <div className="hero-note">A2</div>
        <div className="hero-tag">learn · play · repeat</div>
      </div>
    </div>
  )
}
