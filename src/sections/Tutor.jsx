import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = ['AI Education', 'React / Vite', 'Python', 'Music Production', 'Game Design', 'Pedagogy']

export default function Tutor() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="tutor" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="rounded-3xl p-10 md:p-16 flex flex-col md:flex-row gap-12 items-center"
        style={{ background: 'rgba(13,13,31,0.9)', border: '1px solid rgba(168,85,247,0.15)' }}
      >
        {/* Аватар */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-shrink-0"
        >
          <div
            className="w-48 h-48 rounded-full flex items-center justify-center text-7xl"
            style={{
              background: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(6,182,212,0.2))',
              border: '2px solid rgba(168,85,247,0.3)',
              boxShadow: '0 0 60px rgba(168,85,247,0.2)',
            }}
          >
            👨‍💻
          </div>
        </motion.div>

        {/* Текст */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block"
              style={{ color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)', background: 'rgba(168,85,247,0.05)' }}>
              Тьютор
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Олег Мищенко</h2>
            <p className="text-lg mb-6" style={{ color: '#9ca3af' }}>
              Педагог, разработчик и AI-энтузиаст. Основатель Enxperts Kids.
              Работаю с детьми в Риге и онлайн — помогаю им найти свой путь в мире технологий
              через творчество и реальные проекты.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map(s => (
                <span key={s} className="text-sm px-3 py-1 rounded-full"
                  style={{ background: 'rgba(168,85,247,0.1)', color: '#c084fc', border: '1px solid rgba(168,85,247,0.2)' }}>
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
