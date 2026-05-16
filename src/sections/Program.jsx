import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const disciplines = [
  {
    icon: '🎮',
    title: 'AI Gamedev',
    color: '#a855f7',
    desc: 'Создаём игры с помощью Roblox Studio, Unity и AI-генерации ассетов. От идеи до готовой игры.',
    tools: ['Roblox Studio', 'Unity', 'ChatGPT', 'Meshy AI'],
  },
  {
    icon: '🎵',
    title: 'AI Music',
    color: '#06b6d4',
    desc: 'Пишем треки, создаём биты и целые альбомы используя Suno, Udio и музыкальные AI-инструменты.',
    tools: ['Suno AI', 'Udio', 'ElevenLabs', 'GarageBand'],
  },
  {
    icon: '🌐',
    title: 'AI Webdev',
    color: '#f59e0b',
    desc: 'Строим сайты и веб-приложения с помощью AI-ассистентов. HTML, CSS, React + Cursor.',
    tools: ['Cursor', 'React', 'Tailwind', 'v0.dev'],
  },
  {
    icon: '🤖',
    title: 'AI Apps',
    color: '#10b981',
    desc: 'Создаём чат-ботов, автоматизации и AI-приложения без написания кода с нуля.',
    tools: ['n8n', 'Make', 'Claude API', 'Telegram Bot'],
  },
]

export default function Program() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="program" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block"
          style={{ color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)', background: 'rgba(168,85,247,0.05)' }}>
          Программа
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4">
          4 направления{' '}
          <span style={{ background: 'linear-gradient(135deg, #a855f7, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AI-творчества
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {disciplines.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="rounded-2xl p-8 cursor-default"
            style={{
              background: 'rgba(13,13,31,0.9)',
              border: `1px solid ${d.color}22`,
              boxShadow: `0 0 0 0 ${d.color}00`,
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 40px ${d.color}22`}
            onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 0 0 ${d.color}00`}
          >
            <div className="text-5xl mb-4">{d.icon}</div>
            <h3 className="text-2xl font-bold mb-3" style={{ color: d.color }}>{d.title}</h3>
            <p className="mb-5" style={{ color: '#9ca3af' }}>{d.desc}</p>
            <div className="flex flex-wrap gap-2">
              {d.tools.map(t => (
                <span key={t} className="text-xs px-3 py-1 rounded-full"
                  style={{ background: `${d.color}15`, color: d.color, border: `1px solid ${d.color}30` }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
