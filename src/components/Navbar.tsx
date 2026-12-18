import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Eye, HelpCircle, Users } from 'lucide-react'
import { motion } from 'motion/react'
import ThemeToggle from './ThemeToggle'
import BgmToggle from './BgmToggle'

const navLinks = [
  { to: '/beranda', label: 'Beranda', icon: Home },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/visualisasi', label: 'Visual', icon: Eye },
  { to: '/kuis', label: 'Kuis', icon: HelpCircle },
  { to: '/profil', label: 'Profil', icon: Users },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <>
      {/* ================= DESKTOP TOP NAV ================= */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 pb-2 hidden md:block">
        <div className="max-w-6xl mx-auto">
          <nav className="glass-dark border border-white/15 dark:border-white/15 rounded-full px-5 py-2.5 flex items-center justify-between gap-3 shadow-2xl backdrop-blur-2xl transition-colors">
            {/* Logo with One UI rounded pill */}
            <Link to="/beranda" className="flex items-center gap-3 group flex-shrink-0">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-400 via-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/25 keep-white"
              >
                <span className="text-white text-xl">🌋</span>
              </motion.div>
              <div>
                <p className="text-white font-black text-sm tracking-tight leading-tight group-hover:text-orange-500 dark:group-hover:text-orange-300 transition-colors">
                  Gunung Meletus
                </p>
                <p className="text-blue-300 dark:text-blue-300 text-xs font-medium">Teks Eksplanasi</p>
              </div>
            </Link>

            {/* Desktop Navigation Pills */}
            <div className="flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-full border border-black/5 dark:border-white/10">
              {navLinks.map(({ to, label, icon: Icon }) => {
                const active = location.pathname.startsWith(to)
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`relative flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                      active
                        ? 'text-white keep-white shadow-md'
                        : 'text-slate-600 dark:text-blue-200/80 hover:text-navy-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg shadow-orange-500/30"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon size={15} />
                      {label}
                    </span>
                  </Link>
                )
              })}
            </div>

            {/* Right Controls: BGM Toggle, Theme Toggle & Badge */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <BgmToggle showLabel={true} />
              <ThemeToggle showLabel={true} />
              <span className="hidden xl:inline-block px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-blue-500/15 border border-blue-400/25 text-blue-700 dark:text-blue-200 text-xs font-semibold">
                Bahasa Indonesia
              </span>
            </div>
          </nav>
        </div>
      </header>

      {/* ================= MOBILE FLOATING TOP BAR (LOGO, BGM & THEME TOGGLE) ================= */}
      <div className="md:hidden fixed top-3 left-3 right-3 z-40 flex items-center justify-between pointer-events-none">
        <Link
          to="/beranda"
          className="pointer-events-auto glass-dark border border-white/20 dark:border-white/15 rounded-full px-3.5 py-1.5 flex items-center gap-2 shadow-lg backdrop-blur-xl"
        >
          <span className="text-base">🌋</span>
          <span className="text-xs font-black text-white">Gunung Meletus</span>
        </Link>
        <div className="pointer-events-auto flex items-center gap-2">
          <BgmToggle />
          <ThemeToggle />
        </div>
      </div>

      {/* ================= MOBILE BOTTOM NAVIGATION (SAMSUNG ONE UI STYLE) ================= */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-2 pb-3 pt-1">
        <div className="glass-dark border border-white/20 dark:border-white/20 rounded-[28px] px-2 py-2 flex items-center justify-around shadow-[0_-8px_30px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = location.pathname.startsWith(to)
            return (
              <Link
                key={to}
                to={to}
                className="relative flex flex-col items-center justify-center py-1.5 px-2.5 rounded-2xl touch-manipulation"
              >
                {active && (
                  <motion.div
                    layoutId="activeMobilePill"
                    className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl shadow-lg shadow-orange-500/35"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-transform ${
                    active ? 'scale-110 text-white keep-white' : 'text-slate-500 dark:text-blue-300'
                  }`}
                >
                  <Icon size={19} strokeWidth={active ? 2.5 : 2} />
                </span>
                <span
                  className={`relative z-10 text-[10px] font-semibold tracking-tight mt-0.5 transition-colors ${
                    active ? 'text-white keep-white' : 'text-slate-500 dark:text-blue-300/80'
                  }`}
                >
                  {label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
