import { motion } from 'motion/react'

function StartScreen({ onNavigate, stats }) {
  const today = new Date().toISOString().split('T')[0]
  const hasPlayedToday = stats.lastDailyDate === today

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <motion.div
      className="start-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="logo-section" variants={itemVariants}>
        <div className="logo-ornament">
          <svg viewBox="0 0 100 20" className="ornament-svg">
            <path d="M0 10 Q25 0 50 10 Q75 20 100 10" stroke="currentColor" fill="none" strokeWidth="1"/>
          </svg>
        </div>
        <h1 className="game-title">Ordmästaren</h1>
        <p className="game-subtitle">Utmana ditt ordförråd</p>
        <div className="logo-ornament bottom">
          <svg viewBox="0 0 100 20" className="ornament-svg">
            <path d="M0 10 Q25 20 50 10 Q75 0 100 10" stroke="currentColor" fill="none" strokeWidth="1"/>
          </svg>
        </div>
      </motion.div>

      <motion.div className="menu-section" variants={itemVariants}>
        <motion.button
          className={`menu-btn daily-btn ${hasPlayedToday ? 'completed' : ''}`}
          onClick={() => onNavigate('daily')}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="btn-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div className="btn-content">
            <span className="btn-title">Dagens utmaning</span>
            <span className="btn-desc">
              {hasPlayedToday ? 'Avklarad!' : '10 nya ord väntar'}
            </span>
          </div>
          {!hasPlayedToday && <span className="btn-badge">Ny!</span>}
          {hasPlayedToday && (
            <span className="btn-checkmark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </span>
          )}
        </motion.button>

        <motion.button
          className="menu-btn practice-btn"
          onClick={() => onNavigate('practice')}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="btn-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
          </div>
          <div className="btn-content">
            <span className="btn-title">Öva fritt</span>
            <span className="btn-desc">Välj svårighetsgrad</span>
          </div>
        </motion.button>

        <motion.button
          className="menu-btn stats-btn"
          onClick={() => onNavigate('statistics')}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="btn-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </div>
          <div className="btn-content">
            <span className="btn-title">Statistik</span>
            <span className="btn-desc">
              {stats.totalGames > 0 ? `${stats.totalGames} spel avklarade` : 'Se dina framsteg'}
            </span>
          </div>
        </motion.button>
      </motion.div>

      <motion.div className="stats-preview" variants={itemVariants}>
        <div className="stat-item">
          <span className="stat-value">{stats.currentStreak}</span>
          <span className="stat-label">Streak</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-value">{stats.learnedWords.length}</span>
          <span className="stat-label">Inlärda ord</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-value">
            {stats.totalQuestions > 0
              ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100)
              : 0}%
          </span>
          <span className="stat-label">Träffsäkerhet</span>
        </div>
      </motion.div>

      <motion.footer className="footer" variants={itemVariants}>
        <p>Inspirerat av Högskoleprovets ordförståelse</p>
      </motion.footer>
    </motion.div>
  )
}

export default StartScreen
