import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Register() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="register" className="py-24 px-6 max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="rounded-3xl p-10 md:p-16 relative overflow-hidden"
        style={{ background: 'rgba(13,13,31,0.9)', border: '1px solid rgba(168,85,247,0.2)' }}
      >
        {/* Фоновое свечение */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(168,85,247,0.08) 0%, transparent 70%)' }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-5xl mb-6">🚀</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Готовы начать?
          </h2>
          <p className="text-lg mb-10" style={{ color: '#9ca3af' }}>
            Запишитесь на первое занятие — это бесплатно.
            Мы познакомимся и подберём программу под интересы вашего ребёнка.
          </p>

          <div className="flex flex-col gap-4 items-center">
            <a
              href="https://wa.me/972505433850"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-sm px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 flex items-center justify-center gap-3"
              style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)', boxShadow: '0 0 30px rgba(37,211,102,0.3)' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(37,211,102,0.5)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(37,211,102,0.3)'}
            >
              <span>💬</span> WhatsApp (Израиль)
            </a>

            <a
              href="tel:+37120758866"
              className="w-full max-w-sm px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3"
              style={{ border: '1px solid rgba(168,85,247,0.4)', color: '#e2e8f0', background: 'rgba(168,85,247,0.05)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(168,85,247,0.12)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(168,85,247,0.05)'}
            >
              <span>📞</span> +371 207 588 66 (Латвия)
            </a>

            <a
              href="mailto:olegmiisrael@gmail.com"
              className="text-sm transition-colors duration-200"
              style={{ color: '#6b7280' }}
              onMouseEnter={e => e.currentTarget.style.color = '#a855f7'}
              onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
            >
              olegmiisrael@gmail.com
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
