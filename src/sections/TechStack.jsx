import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const tools = [
  { name: 'ChatGPT', emoji: '🧠', category: 'AI Assistant' },
  { name: 'Claude', emoji: '✨', category: 'AI Assistant' },
  { name: 'Cursor', emoji: '⚡', category: 'Code Editor' },
  { name: 'Suno AI', emoji: '🎵', category: 'Music AI' },
  { name: 'Midjourney', emoji: '🎨', category: 'Image AI' },
  { name: 'ElevenLabs', emoji: '🎙️', category: 'Voice AI' },
  { name: 'Roblox Studio', emoji: '🎮', category: 'Game Dev' },
  { name: 'React', emoji: '⚛️', category: 'Web Dev' },
  { name: 'n8n', emoji: '🔗', category: 'Automation' },
  { name: 'Telegram Bot', emoji: '🤖', category: 'Apps' },
  { name: 'Figma', emoji: '🖼️', category: 'Design' },
  { name: 'GitHub', emoji: '🐙', category: 'Version Control' },
]

export default function TechStack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="stack" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block"
          style={{ color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)', background: 'rgba(245,158,11,0.05)' }}>
          Инструменты
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4">
          Стек{' '}
          <span style={{ background: 'linear-gradient(135deg, #f59e0b, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            настоящих AI-мейкеров
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {tools.map((tool, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ scale: 1.05, transition: { duration: 0.15 } }}
            className="rounded-xl p-4 text-center cursor-default"
            style={{ background: 'rgba(13,13,31,0.9)', border: '1px solid rgba(168,85,247,0.12)' }}
          >
            <div className="text-3xl mb-2">{tool.emoji}</div>
            <div className="font-semibold text-sm mb-1">{tool.name}</div>
            <div className="text-xs" style={{ color: '#6b7280' }}>{tool.category}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
