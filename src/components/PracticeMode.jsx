import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { getRandomWords } from '../data/wordBank'
import QuizCard from './QuizCard'
import ResultScreen from './ResultScreen'

function PracticeMode({ onBack, stats, updateStats }) {
  const [gameState, setGameState] = useState('setup') // setup, playing, result
  const [difficulty, setDifficulty] = useState(null)
  const [questionCount, setQuestionCount] = useState(10)
  const [words, setWords] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])

  const difficulties = [
    { id: 1, name: 'Lätt', description: 'Vanliga ord', color: '#2D5A4A' },
    { id: 2, name: 'Medel', description: 'Mer utmanande', color: '#8B6914' },
    { id: 3, name: 'Svår', description: 'Högskoleprovsnivå', color: '#7B2D42' },
    { id: null, name: 'Blandad', description: 'Alla nivåer', color: '#4A4A6A' }
  ]

  const questionOptions = [5, 10, 15, 20]

  const startGame = () => {
    const selectedWords = getRandomWords(questionCount, difficulty)
    setWords(selectedWords)
    setCurrentIndex(0)
    setAnswers([])
    setGameState('playing')
  }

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

    updateStats({
      totalGames: stats.totalGames + 1,
      totalCorrect: stats.totalCorrect + correctCount,
      totalQuestions: stats.totalQuestions + words.length,
      learnedWords: newLearnedWords
    })

    setGameState('result')
  }

  const playAgain = () => {
    setGameState('setup')
    setDifficulty(null)
  }

  const correctCount = answers.filter(a => a.correct).length

  if (gameState === 'result') {
    return (
      <ResultScreen
        answers={answers}
        words={words}
        onBack={onBack}
        onPlayAgain={playAgain}
        isDaily={false}
      />
    )
  }

  if (gameState === 'setup') {
    return (
      <div className="game-screen practice-setup">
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
          <h2 className="game-mode-title">Öva fritt</h2>
          <div className="header-spacer"></div>
        </header>

        <motion.div
          className="setup-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="setup-section">
            <h3>Välj svårighetsgrad</h3>
            <div className="difficulty-grid">
              {difficulties.map((diff, index) => (
                <motion.button
                  key={diff.id}
                  className={`difficulty-btn ${difficulty === diff.id ? 'selected' : ''}`}
                  onClick={() => setDifficulty(diff.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ '--accent-color': diff.color }}
                >
                  <span className="diff-name">{diff.name}</span>
                  <span className="diff-desc">{diff.description}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="setup-section">
            <h3>Antal frågor</h3>
            <div className="question-count-grid">
              {questionOptions.map((count) => (
                <motion.button
                  key={count}
                  className={`count-btn ${questionCount === count ? 'selected' : ''}`}
                  onClick={() => setQuestionCount(count)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {count}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
            className="start-game-btn"
            onClick={startGame}
            disabled={difficulty === undefined}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Starta</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="game-screen practice-mode">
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
          <h2 className="game-mode-title">Övning</h2>
          <div className="difficulty-badge">
            {difficulties.find(d => d.id === difficulty)?.name || 'Blandad'}
          </div>
        </div>

        <div className="header-spacer"></div>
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

export default PracticeMode
