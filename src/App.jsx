import { lazy, Suspense } from 'react'
import Hero from './sections/Hero'

const Mission = lazy(() => import('./sections/Mission'))
const Program = lazy(() => import('./sections/Program'))
const TechStack = lazy(() => import('./sections/TechStack'))
const Studio = lazy(() => import('./sections/Studio'))
const Tutor = lazy(() => import('./sections/Tutor'))
const Register = lazy(() => import('./sections/Register'))

function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{ background: 'rgba(5,5,16,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(168,85,247,0.1)' }}
    >
      <div className="font-bold text-lg" style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Enxperts Kids
      </div>
      <div className="hidden md:flex gap-6 text-sm" style={{ color: '#9ca3af' }}>
        {[['Миссия', '#mission'], ['Программа', '#program'], ['Стек', '#stack'], ['Тьютор', '#tutor']].map(([label, href]) => (
          <a key={href} href={href} className="hover:text-white transition-colors duration-200">{label}</a>
        ))}
      </div>
      <a
        href="#register"
        className="px-4 py-2 rounded-lg text-sm font-medium text-white"
        style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)' }}
      >
        Записаться
      </a>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="py-12 px-6 text-center border-t" style={{ borderColor: 'rgba(168,85,247,0.1)', color: '#6b7280' }}>
      <div className="font-bold text-lg mb-2" style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Enxperts Kids
      </div>
      <p className="text-sm">Детская AI школа · Рига, Латвия · 2024</p>
      <p className="text-sm mt-1">olegmiisrael@gmail.com · +371 207 588 66</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Hero />
        <Suspense fallback={null}>
          <Mission />
          <Program />
          <TechStack />
          <Studio />
          <Tutor />
          <Register />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
