import { useState, useMemo } from 'react'
import { motion } from 'motion/react'

function QuizCard({ word, onAnswer, questionNumber }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [hasAnswered, setHasAnswered] = useState(false)

  // Blanda alternativen en gång per fråga
  const shuffledOptions = useMemo(() => {
    return [...word.options].sort(() => Math.random() - 0.5)
  }, [word])

  const handleSelect = (option) => {
    if (hasAnswered) return

    setSelectedAnswer(option)
    setHasAnswered(true)

    const isCorrect = option === word.correctAnswer
    onAnswer(isCorrect, option)
  }

  const getOptionClass = (option) => {
    if (!hasAnswered) return ''
    if (option === word.correctAnswer) return 'correct'
    if (option === selectedAnswer && option !== word.correctAnswer) return 'incorrect'
    return 'dimmed'
  }

  const cardVariants = {
    initial: { opacity: 0, x: 50, rotateY: -5 },
    animate: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    },
    exit: {
      opacity: 0,
      x: -50,
      rotateY: 5,
      transition: { duration: 0.3 }
    }
  }

  const optionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.2 + i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }
    })
  }

  return (
    <motion.div
      className="quiz-card"
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="card-inner">
        <div className="question-section">
          <div className="question-label">Vad betyder</div>
          <motion.h2
            className="question-word"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            {word.word}
          </motion.h2>
          <div className="difficulty-indicator">
            {[1, 2, 3].map((level) => (
              <span
                key={level}
                className={`difficulty-dot ${level <= word.difficulty ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>

        <div className="options-section">
          {shuffledOptions.map((option, index) => (
            <motion.button
              key={option}
              className={`option-btn ${getOptionClass(option)} ${selectedAnswer === option ? 'selected' : ''}`}
              onClick={() => handleSelect(option)}
              disabled={hasAnswered}
              variants={optionVariants}
              initial="initial"
              animate="animate"
              custom={index}
              whileHover={!hasAnswered ? { scale: 1.01, x: 4 } : {}}
              whileTap={!hasAnswered ? { scale: 0.99 } : {}}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">{option}</span>
              {hasAnswered && option === word.correctAnswer && (
                <motion.span
                  className="correct-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </motion.span>
              )}
              {hasAnswered && option === selectedAnswer && option !== word.correctAnswer && (
                <motion.span
                  className="incorrect-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>

        {hasAnswered && (
          <motion.div
            className="feedback-section"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className={`feedback-badge ${selectedAnswer === word.correctAnswer ? 'correct' : 'incorrect'}`}>
              {selectedAnswer === word.correctAnswer ? 'Rätt!' : 'Fel!'}
            </div>
            {word.example && (
              <p className="example-sentence">
                <span className="example-label">Exempel:</span> {word.example}
              </p>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default QuizCard
