import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { number: '9–17', label: 'лет — наша аудитория' },
  { number: '4', label: 'дисциплины AI-творчества' },
  { number: '100%', label: 'проектов от детей' },
]

export default function Mission() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="mission" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block"
          style={{ color: '#06b6d4', border: '1px solid rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.05)' }}>
          Миссия
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
          AI — это не угроза.
          <span style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {' '}Это суперсила.
          </span>
        </h2>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: '#9ca3af' }}>
          Enxperts Kids — это место, где дети из зрителей превращаются в создателей.
          Мы даём им инструменты AI и учим делать реальные вещи: игры, музыку, сайты, приложения.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            className="rounded-2xl p-8 text-center"
            style={{ background: 'rgba(13,13,31,0.8)', border: '1px solid rgba(168,85,247,0.15)' }}
          >
            <div className="text-5xl font-bold mb-2"
              style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {s.number}
            </div>
            <div style={{ color: '#9ca3af' }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
