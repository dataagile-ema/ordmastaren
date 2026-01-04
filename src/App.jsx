import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import DailyChallenge from './components/DailyChallenge'
import PracticeMode from './components/PracticeMode'
import Statistics from './components/Statistics'
import StartScreen from './components/StartScreen'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('start')
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('ordmastaren-stats')
    return saved ? JSON.parse(saved) : {
      totalGames: 0,
      totalCorrect: 0,
      totalQuestions: 0,
      currentStreak: 0,
      bestStreak: 0,
      dailyChallengesCompleted: 0,
      lastDailyDate: null,
      learnedWords: [],
      dailyHistory: []
    }
  })

  useEffect(() => {
    localStorage.setItem('ordmastaren-stats', JSON.stringify(stats))
  }, [stats])

  const updateStats = (newStats) => {
    setStats(prev => ({ ...prev, ...newStats }))
  }

  const renderView = () => {
    switch (currentView) {
      case 'daily':
        return <DailyChallenge onBack={() => setCurrentView('start')} stats={stats} updateStats={updateStats} />
      case 'practice':
        return <PracticeMode onBack={() => setCurrentView('start')} stats={stats} updateStats={updateStats} />
      case 'statistics':
        return <Statistics onBack={() => setCurrentView('start')} stats={stats} />
      default:
        return <StartScreen onNavigate={setCurrentView} stats={stats} />
    }
  }

  return (
    <div className="app">
      <div className="paper-texture"></div>
      <div className="grain-overlay"></div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="view-container"
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
