import { useState } from 'react'
import Home from './components/Home'
import Vocabulary from './components/Vocabulary'
import TaskMenu from './components/TaskMenu'
import Flashcards from './components/games/Flashcards'
import Quiz from './components/games/Quiz'
import Unjumble from './components/games/Unjumble'
import MatchUp from './components/games/MatchUp'
import SpeakingCards from './components/games/SpeakingCards'
import SpinWheel from './components/games/SpinWheel'
import GroupSort from './components/games/GroupSort'
import CompleteSentence from './components/games/CompleteSentence'
import FindMatch from './components/games/FindMatch'
import Anagram from './components/games/Anagram'
import OpenBox from './components/games/OpenBox'
import MatchingPairs from './components/games/MatchingPairs'

const TABS = [
  { id: 'home', label: 'Главная' },
  { id: 'vocabulary', label: 'Словарь' },
  { id: 'tasks', label: 'Задания' },
]

const GAME_SCREENS = [
  'flashcards',
  'quiz',
  'unjumble',
  'matchup',
  'speaking',
  'wheel',
  'groupsort',
  'complete',
  'findmatch',
  'anagram',
  'openbox',
  'pairs',
]

export default function App() {
  const [screen, setScreen] = useState('home')

  const activeTab = ['vocabulary', 'tasks'].includes(screen)
    ? screen
    : GAME_SCREENS.includes(screen)
    ? 'tasks'
    : 'home'

  const back = () => setScreen('tasks')

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <Home onNavigate={setScreen} />
      case 'vocabulary':
        return <Vocabulary />
      case 'tasks':
        return <TaskMenu onNavigate={setScreen} />
      case 'flashcards':
        return <Flashcards onBack={back} />
      case 'quiz':
        return <Quiz onBack={back} />
      case 'unjumble':
        return <Unjumble onBack={back} />
      case 'matchup':
        return <MatchUp onBack={back} />
      case 'speaking':
        return <SpeakingCards onBack={back} />
      case 'wheel':
        return <SpinWheel onBack={back} />
      case 'groupsort':
        return <GroupSort onBack={back} />
      case 'complete':
        return <CompleteSentence onBack={back} />
      case 'findmatch':
        return <FindMatch onBack={back} />
      case 'anagram':
        return <Anagram onBack={back} />
      case 'openbox':
        return <OpenBox onBack={back} />
      case 'pairs':
        return <MatchingPairs onBack={back} />
      default:
        return <Home onNavigate={setScreen} />
    }
  }

  return (
    <div className="app-shell">
      <div className="topbar">
        <span className="topbar-title" onClick={() => setScreen('home')} style={{ cursor: 'pointer' }}>
          Lexis Lab
        </span>
      </div>
      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-chip ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setScreen(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {renderScreen()}
    </div>
  )
}
