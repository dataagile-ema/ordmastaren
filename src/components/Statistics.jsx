import { motion } from 'motion/react'

function Statistics({ onBack, stats }) {
  const accuracy = stats.totalQuestions > 0
    ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100)
    : 0

  const getLast7Days = () => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayData = stats.dailyHistory.find(h => h.date === dateStr)
      days.push({
        date: dateStr,
        dayName: date.toLocaleDateString('sv-SE', { weekday: 'short' }),
        score: dayData ? dayData.score : null,
        total: dayData ? dayData.total : null,
        played: !!dayData
      })
    }
    return days
  }

  const last7Days = getLast7Days()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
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
      className="statistics-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.header className="stats-header" variants={itemVariants}>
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
        <h2>Statistik</h2>
        <div className="header-spacer"></div>
      </motion.header>

      <motion.div className="stats-grid" variants={itemVariants}>
        <div className="stat-card highlight">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </div>
          <div className="stat-value">{stats.currentStreak}</div>
          <div className="stat-label">Streak</div>
          {stats.bestStreak > stats.currentStreak && (
            <div className="stat-sublabel">Bäst: {stats.bestStreak}</div>
          )}
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div className="stat-value">{stats.totalGames}</div>
          <div className="stat-label">Spel</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className="stat-value">{accuracy}%</div>
          <div className="stat-label">Träffsäkerhet</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
          </div>
          <div className="stat-value">{stats.learnedWords.length}</div>
          <div className="stat-label">Inlärda ord</div>
        </div>
      </motion.div>

      <motion.div className="weekly-section" variants={itemVariants}>
        <h3>Senaste 7 dagarna</h3>
        <div className="weekly-grid">
          {last7Days.map((day, index) => (
            <motion.div
              key={day.date}
              className={`day-card ${day.played ? 'played' : 'missed'}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <span className="day-name">{day.dayName}</span>
              {day.played ? (
                <>
                  <div className="day-score">
                    <span className="score-value">{day.score}</span>
                    <span className="score-separator">/</span>
                    <span className="score-total">{day.total}</span>
                  </div>
                  <div className="day-indicator played">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                </>
              ) : (
                <div className="day-indicator missed">
                  <span>—</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div className="totals-section" variants={itemVariants}>
        <h3>Totalt</h3>
        <div className="totals-list">
          <div className="total-item">
            <span className="total-label">Dagliga utmaningar</span>
            <span className="total-value">{stats.dailyChallengesCompleted}</span>
          </div>
          <div className="total-item">
            <span className="total-label">Frågor besvarade</span>
            <span className="total-value">{stats.totalQuestions}</span>
          </div>
          <div className="total-item">
            <span className="total-label">Rätta svar</span>
            <span className="total-value">{stats.totalCorrect}</span>
          </div>
        </div>
      </motion.div>

      {stats.learnedWords.length > 0 && (
        <motion.div className="words-section" variants={itemVariants}>
          <h3>Inlärda ord</h3>
          <div className="words-cloud">
            {stats.learnedWords.slice(-20).map((word, index) => (
              <motion.span
                key={word}
                className="word-tag"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.03 }}
              >
                {word}
              </motion.span>
            ))}
            {stats.learnedWords.length > 20 && (
              <span className="more-words">+{stats.learnedWords.length - 20} till</span>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Statistics
