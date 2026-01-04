import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { getDailyWords } from '../data/wordBank'
import QuizCard from './QuizCard'
import ResultScreen from './ResultScreen'

function DailyChallenge({ onBack, stats, updateStats }) {
  const [words] = useState(() => getDailyWords(10))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)
  const [hasCompletedToday, setHasCompletedToday] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    if (stats.lastDailyDate === today) {
      setHasCompletedToday(true)
      // Visa resultat från tidigare idag
      const todayResult = stats.dailyHistory.find(h => h.date === today)
      if (todayResult) {
        setAnswers(todayResult.answers || [])
        setShowResult(true)
      }
    }
  }, [stats.lastDailyDate, stats.dailyHistory, today])

  const handleAnswer = (isCorrect, selectedAnswer) => {
    const newAnswers = [...answers, {
      word: words[currentIndex].word,
      correct: isCorrect,
      selectedAnswer,
      correctAnswer: words[currentIndex].correctAnswer
    }]
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentIndex < words.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        finishGame(newAnswers)
      }
    }, 1500)
  }

  const finishGame = (finalAnswers) => {
    const correctCount = finalAnswers.filter(a => a.correct).length
    const newLearnedWords = [...new Set([
      ...stats.learnedWords,
      ...finalAnswers.filter(a => a.correct).map(a => a.word)
    ])]

    const newStreak = stats.lastDailyDate === getYesterday()
      ? stats.currentStreak + 1
      : 1

    const newDailyHistory = [
      ...stats.dailyHistory.filter(h => h.date !== today),
      { date: today, score: correctCount, total: words.length, answers: finalAnswers }
    ]

    updateStats({
      totalGames: stats.totalGames + 1,
      totalCorrect: stats.totalCorrect + correctCount,
      totalQuestions: stats.totalQuestions + words.length,
      currentStreak: newStreak,
      bestStreak: Math.max(stats.bestStreak, newStreak),
      dailyChallengesCompleted: stats.dailyChallengesCompleted + 1,
      lastDailyDate: today,
      learnedWords: newLearnedWords,
      dailyHistory: newDailyHistory.slice(-30) // Behåll senaste 30 dagarna
    })

    setShowResult(true)
  }

  const getYesterday = () => {
    const d = new Date()
    d.setDate(d.getDate() - 1)
    return d.toISOString().split('T')[0]
  }

  const correctCount = answers.filter(a => a.correct).length

  if (showResult) {
    return (
      <ResultScreen
        answers={answers}
        words={words}
        onBack={onBack}
        isDaily={true}
        alreadyCompleted={hasCompletedToday}
      />
    )
  }

  return (
    <div className="game-screen daily-challenge">
      <header className="game-header">
        <motion.button
          className="back-btn"
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </motion.button>

        <div className="header-center">
          <h2 className="game-mode-title">Dagens utmaning</h2>
          <div className="date-display">
            {new Date().toLocaleDateString('sv-SE', {
              weekday: 'long',
              day: 'numeric',
              month: 'long'
            })}
          </div>
        </div>

        <div className="streak-badge">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <span>{stats.currentStreak}</span>
        </div>
      </header>

      <div className="progress-section">
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex) / words.length) * 100}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
        <div className="progress-text">
          <span className="current">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total">{words.length}</span>
        </div>
      </div>

      <div className="score-display">
        <motion.span
          key={correctCount}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          className="score-correct"
        >
          {correctCount}
        </motion.span>
        <span className="score-label">rätt hittills</span>
      </div>

      <AnimatePresence mode="wait">
        <QuizCard
          key={currentIndex}
          word={words[currentIndex]}
          onAnswer={handleAnswer}
          questionNumber={currentIndex + 1}
        />
      </AnimatePresence>
    </div>
  )
}

export default DailyChallenge
