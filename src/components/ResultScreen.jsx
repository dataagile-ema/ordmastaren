import { motion } from 'motion/react'

function ResultScreen({ answers, words, onBack, onPlayAgain, isDaily, alreadyCompleted }) {
  const correctCount = answers.filter(a => a.correct).length
  const percentage = Math.round((correctCount / answers.length) * 100)

  const getMessage = () => {
    if (percentage === 100) return { text: 'Perfekt!', emoji: '' }
    if (percentage >= 80) return { text: 'Utmärkt!', emoji: '' }
    if (percentage >= 60) return { text: 'Bra jobbat!', emoji: '' }
    if (percentage >= 40) return { text: 'Fortsätt öva!', emoji: '' }
    return { text: 'Du lär dig!', emoji: '' }
  }

  const message = getMessage()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <motion.div
      className="result-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.header className="result-header" variants={itemVariants}>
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
        <h2>{isDaily ? 'Dagens resultat' : 'Resultat'}</h2>
        <div className="header-spacer"></div>
      </motion.header>

      <motion.div className="result-score-section" variants={itemVariants}>
        <div className="score-circle">
          <svg viewBox="0 0 100 100" className="score-ring">
            <circle cx="50" cy="50" r="45" className="ring-bg"/>
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              className="ring-fill"
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * percentage / 100) }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="score-content">
            <motion.span
              className="score-number"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              {correctCount}
            </motion.span>
            <span className="score-divider">/</span>
            <span className="score-total">{answers.length}</span>
          </div>
        </div>

        <motion.div
          className="result-message"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="message-text">{message.text}</span>
          <span className="message-percentage">{percentage}% rätt</span>
        </motion.div>
      </motion.div>

      <motion.div className="answers-review" variants={itemVariants}>
        <h3>Genomgång</h3>
        <div className="answers-list">
          {answers.map((answer, index) => (
            <motion.div
              key={index}
              className={`answer-item ${answer.correct ? 'correct' : 'incorrect'}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.05 }}
            >
              <div className="answer-status">
                {answer.correct ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                )}
              </div>
              <div className="answer-content">
                <span className="answer-word">{answer.word}</span>
                {!answer.correct && (
                  <span className="answer-correction">
                    Rätt: <strong>{answer.correctAnswer}</strong>
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div className="result-actions" variants={itemVariants}>
        {!isDaily && onPlayAgain && (
          <motion.button
            className="action-btn primary"
            onClick={onPlayAgain}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 4v6h-6M1 20v-6h6"/>
              <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
            </svg>
            <span>Spela igen</span>
          </motion.button>
        )}
        <motion.button
          className="action-btn secondary"
          onClick={onBack}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span>Till startsidan</span>
        </motion.button>
      </motion.div>

      {isDaily && !alreadyCompleted && (
        <motion.div
          className="share-section"
          variants={itemVariants}
        >
          <p className="share-text">
            Kom tillbaka imorgon för en ny utmaning!
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ResultScreen
