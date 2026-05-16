import { motion } from 'framer-motion'

const words = ['AI', 'Будущее', 'Творчество', 'Код', 'Магию']

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Фоновые круги */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)', top: '10%', left: '50%', x: '-50%' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)', bottom: '15%', right: '10%' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Бейдж */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 px-4 py-2 rounded-full text-sm font-medium"
        style={{ border: '1px solid rgba(168,85,247,0.4)', color: '#a855f7', background: 'rgba(168,85,247,0.08)' }}
      >
        🚀 Школа AI для детей 9–17 лет · Рига
      </motion.div>

      {/* Заголовок */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-5xl md:text-7xl font-bold leading-tight mb-6"
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        Дети создают{' '}
        <span
          className="block"
          style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          с помощью AI
        </span>
      </motion.h1>

      {/* Подзаголовок */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="text-lg md:text-xl mb-10 max-w-xl"
        style={{ color: '#9ca3af' }}
      >
        Мы учим детей создавать игры, музыку, сайты и приложения —
        используя инструменты AI как профессионалы.
      </motion.p>

      {/* CTA кнопки */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <a
          href="#register"
          className="px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300"
          style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(168,85,247,0.7)'}
          onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(168,85,247,0.4)'}
        >
          Записаться на курс
        </a>
        <a
          href="#program"
          className="px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
          style={{ border: '1px solid rgba(168,85,247,0.4)', color: '#e2e8f0', background: 'rgba(168,85,247,0.05)' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(168,85,247,0.12)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(168,85,247,0.05)'}
        >
          Смотреть программу →
        </a>
      </motion.div>

      {/* Плавающие теги */}
      <motion.div
        className="absolute top-1/4 left-8 text-xs px-3 py-1 rounded-full hidden md:block"
        style={{ border: '1px solid rgba(6,182,212,0.3)', color: '#06b6d4', background: 'rgba(6,182,212,0.05)' }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        🎮 Игры
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-8 text-xs px-3 py-1 rounded-full hidden md:block"
        style={{ border: '1px solid rgba(245,158,11,0.3)', color: '#f59e0b', background: 'rgba(245,158,11,0.05)' }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        🎵 Музыка
      </motion.div>
      <motion.div
        className="absolute bottom-1/3 left-12 text-xs px-3 py-1 rounded-full hidden md:block"
        style={{ border: '1px solid rgba(168,85,247,0.3)', color: '#a855f7', background: 'rgba(168,85,247,0.05)' }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        🤖 AI
      </motion.div>

      {/* Скролл-индикатор */}
      <motion.div
        className="absolute bottom-8 left-1/2"
        style={{ x: '-50%' }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full flex items-start justify-center pt-2" style={{ border: '2px solid rgba(168,85,247,0.4)' }}>
          <motion.div
            className="w-1.5 h-3 rounded-full"
            style={{ background: '#a855f7' }}
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
