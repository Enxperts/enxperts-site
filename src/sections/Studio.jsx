import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const placeholders = [
  { label: 'Gamedev урок', color: '#a855f7' },
  { label: 'Music сессия', color: '#06b6d4' },
  { label: 'Web проект', color: '#f59e0b' },
  { label: 'AI Apps', color: '#10b981' },
  { label: 'Презентация', color: '#a855f7' },
  { label: 'Хакатон', color: '#06b6d4' },
]

export default function Studio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="studio" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block"
          style={{ color: '#10b981', border: '1px solid rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.05)' }}>
          Студия
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4">
          Смотри как это{' '}
          <span style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            происходит
          </span>
        </h2>
        <p className="mt-4 text-lg" style={{ color: '#9ca3af' }}>
          Реальные занятия, реальные проекты, реальные эмоции
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {placeholders.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="rounded-2xl aspect-square flex items-center justify-center text-center cursor-default"
            style={{
              background: `linear-gradient(135deg, ${p.color}18, ${p.color}05)`,
              border: `1px solid ${p.color}25`,
            }}
          >
            <div>
              <div className="text-4xl mb-3">📸</div>
              <div className="text-sm font-medium" style={{ color: p.color }}>{p.label}</div>
              <div className="text-xs mt-1" style={{ color: '#6b7280' }}>фото скоро</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
