const TASKS = [
  {
    id: 'matchup',
    title: 'Match up',
    desc: 'Соедини английские фразы с переводом.',
    icon: '⇄',
    alt: 'alt1',
    active: true,
  },
  {
    id: 'quiz',
    title: 'Quiz',
    desc: 'Выбери правильный перевод или значение.',
    icon: '?',
    alt: 'alt2',
    active: true,
  },
  {
    id: 'flashcards',
    title: 'Flash cards',
    desc: 'Переворачивай карточки: слово → перевод → пример.',
    icon: '▢',
    alt: 'alt3',
    active: true,
  },
  {
    id: 'unjumble',
    title: 'Unjumble',
    desc: 'Собери предложение в правильном порядке.',
    icon: '↻',
    alt: 'alt4',
    active: true,
  },
  {
    id: 'speaking',
    title: 'Speaking cards',
    desc: 'Рандомные карточки для устной практики.',
    icon: '♡',
    alt: 'alt5',
    active: true,
  },
  {
    id: 'wheel',
    title: 'Spin the wheel',
    desc: 'Крути колесо и выполняй мини-задание.',
    icon: '◔',
    alt: 'alt1',
    active: true,
  },
  {
    id: 'groupsort',
    title: 'Group sort',
    desc: 'Разложи слова по категориям.',
    icon: '▤',
    alt: 'alt2',
    active: true,
  },
  {
    id: 'complete',
    title: 'Complete the sentence',
    desc: 'Вставь подходящую фразу в пропуск.',
    icon: '☰',
    alt: 'alt3',
    active: true,
  },
  {
    id: 'findmatch',
    title: 'Find the match',
    desc: 'Найди пары: слово + значение.',
    icon: '◎',
    alt: 'alt4',
    active: true,
  },
  {
    id: 'anagram',
    title: 'Anagram',
    desc: 'Собери слово или фразу из кусочков.',
    icon: 'ABC',
    alt: 'alt5',
    active: true,
  },
  {
    id: 'openbox',
    title: 'Open the box',
    desc: 'Открой коробку и выполни задание.',
    icon: '▦',
    alt: 'alt1',
    active: true,
  },
  {
    id: 'pairs',
    title: 'Matching pairs',
    desc: 'Найди все одинаковые пары карточек.',
    icon: '❑❑',
    alt: 'alt2',
    active: true,
  },
]

export default function TaskMenu({ onNavigate }) {
  return (
    <div className="screen">
      <p className="hero-desc" style={{ marginBottom: 20 }}>
        Выбери, как хочешь потренировать слова сегодня.
      </p>
      <div className="task-grid">
        {TASKS.map((t) => (
          <button
            key={t.id}
            className="task-card"
            disabled={!t.active}
            onClick={() => t.active && onNavigate(t.id)}
          >
            <div className={`task-icon ${t.alt}`}>{t.icon}</div>
            <div className="task-body">
              <p className="task-title">{t.title}</p>
              <p className="task-desc">{t.desc}</p>
              {!t.active && <p className="soon-badge" style={{ marginTop: 6 }}>Скоро</p>}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
