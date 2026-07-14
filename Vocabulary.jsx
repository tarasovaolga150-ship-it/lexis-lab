import { useState } from 'react'
import { words, categories } from '../data/words'

export default function Vocabulary() {
  const [activeCategory, setActiveCategory] = useState('Все')
  const [favorites, setFavorites] = useState({})

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filtered =
    activeCategory === 'Все' ? words : words.filter((w) => w.category === activeCategory)

  return (
    <div className="screen">
      <div className="filter-row">
        {['Все', ...categories].map((cat) => (
          <button
            key={cat}
            className={`tab-chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.map((w) => (
        <div className="word-card" key={w.id}>
          <div className="word-card-top">
            <div>
              <p className="word-phrase">{w.phrase}</p>
              <p className="word-translation">{w.translation}</p>
            </div>
            <button
              className="heart-btn"
              onClick={() => toggleFavorite(w.id)}
              aria-label="В избранное"
            >
              {favorites[w.id] ? '♥' : '♡'}
            </button>
          </div>
          <p className="word-example">{w.example}</p>
          <span className="tag-pill">
            {w.category} · {w.type}
          </span>
        </div>
      ))}
    </div>
  )
}
