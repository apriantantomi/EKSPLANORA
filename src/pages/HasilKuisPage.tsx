import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle, RotateCcw, BookOpen, ArrowRight, Award } from 'lucide-react'
import { motion, useSpring, useTransform } from 'motion/react'
import { useQuiz, quizQuestions } from '../context/QuizContext'
import { TrophySVG, CelebrationParticles } from '../components/Illustrations'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'

// Animated Score Counter Component
function AnimatedScoreNumber({ target }: { target: number }) {
  const spring = useSpring(0, { bounce: 0, duration: 1800 })
  const display = useTransform(spring, (current) => Math.round(current))
  const [val, setVal] = useState(0)

  useEffect(() => {
    spring.set(target)
    return display.on('change', (latest) => setVal(latest))
  }, [spring, display, target])

  return <span>{val}</span>
}

export default function HasilKuisPage() {
  const navigate = useNavigate()
  const { quizState, resetQuiz } = useQuiz()
  const { score, answers, submitted } = quizState

  useEffect(() => {
    if (!submitted) navigate('/kuis')
  }, [submitted, navigate])

  const total = quizQuestions.length
  const incorrect = total - score
  const percentage = Math.round((score / total) * 100)

  const getScoreMessage = () => {
    if (percentage >= 90)
      return {
        emoji: '🏆',
        msg: 'Luar Biasa! Kamu sangat memahami materi Teks Eksplanasi Gunung Meletus!',
        color: 'text-amber-400',
      }
    if (percentage >= 70)
      return {
        emoji: '🎉',
        msg: 'Bagus Sekali! Kamu menguasai sebagian besar materi dan konsep ilmiahnya.',
        color: 'text-emerald-400',
      }
    if (percentage >= 50)
      return {
        emoji: '👍',
        msg: 'Cukup Baik! Pelajari kembali detail teks untuk mempertajam pemahamanmu.',
        color: 'text-blue-400',
      }
    return {
      emoji: '💪',
      msg: 'Tetap Semangat! Jangan berkecil hati, buka kembali materi dan coba lagi ya!',
      color: 'text-orange-400',
    }
  }

  const scoreMsg = getScoreMessage()
  const circumference = 2 * Math.PI * 54
  const dashOffset = circumference - (percentage / 100) * circumference

  if (!submitted) return null

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-[#060e28] dark:via-[#0a1a45] dark:to-[#132861] p-6 text-navy-900 dark:text-white selection:bg-orange-500 selection:text-white transition-colors duration-300">
      <CelebrationParticles />

        <div className="max-w-4xl mx-auto">
          {/* Header with One UI word-by-word animation */}
          <OneUIHeading
            badge="Evaluasi Pembelajaran Berhasil"
            badgeIcon="🎊"
            title="Kuis Selesai! Selamat!"
            subtitle={scoreMsg.msg}
            gradientWords={['Selamat!']}
            align="center"
            size="lg"
          />

          {/* Main Dashboard One UI Card */}
          <OneUICard variant="solid" className="mb-8 mt-6 !p-6 md:!p-10 border border-white/15">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              {/* Circular Animated Indicator */}
              <div className="md:col-span-5 flex flex-col items-center justify-center text-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg width="160" height="160" className="rotate-[-90deg]">
                    <circle
                      cx="80"
                      cy="80"
                      r="54"
                      fill="none"
                      stroke="#132861"
                      strokeWidth="12"
                    />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="54"
                      fill="none"
                      stroke="url(#scoreGrad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: dashOffset }}
                      transition={{ duration: 1.8, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ff9229" />
                        <stop offset="100%" stopColor="#ff4500" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl md:text-5xl font-black text-white">
                      <AnimatedScoreNumber target={percentage} />%
                    </span>
                    <span className="text-blue-300 text-xs font-semibold tracking-wider uppercase mt-1">
                      Skor Akhir
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-center">
                  <TrophySVG size={70} />
                </div>
              </div>

              {/* Stat Summary Cards */}
              <div className="md:col-span-7 grid grid-cols-2 gap-4">
                <div className="glass-dark border border-emerald-500/30 rounded-2xl p-5 text-center">
                  <div className="text-4xl font-black text-white mb-1">
                    <AnimatedScoreNumber target={score} />
                  </div>
                  <div className="text-emerald-400 font-bold text-xs flex items-center justify-center gap-1.5">
                    <CheckCircle size={15} />
                    <span>Jawaban Benar</span>
                  </div>
                </div>

                <div className="glass-dark border border-red-500/30 rounded-2xl p-5 text-center">
                  <div className="text-4xl font-black text-white mb-1">
                    <AnimatedScoreNumber target={incorrect} />
                  </div>
                  <div className="text-red-400 font-bold text-xs flex items-center justify-center gap-1.5">
                    <XCircle size={15} />
                    <span>Jawaban Salah</span>
                  </div>
                </div>

                <div className="glass-dark border border-white/10 rounded-2xl p-5 text-center">
                  <div className="text-4xl font-black text-white mb-1">{total}</div>
                  <div className="text-blue-300 font-semibold text-xs">Total Soal Dijawab</div>
                </div>

                <div className="glass-dark border border-white/10 rounded-2xl p-5 text-center">
                  <div className="text-3xl mb-1">{scoreMsg.emoji}</div>
                  <div className="text-orange-400 font-bold text-xs uppercase tracking-wide">
                    {percentage >= 70 ? 'Lulus Sempurna' : 'Perlu Ulasan'}
                  </div>
                </div>
              </div>
            </div>
          </OneUICard>

          {/* Answer Review Section */}
          <OneUICard className="mb-8 !p-6 md:!p-8">
            <h3 className="text-white font-extrabold text-xl mb-6 flex items-center gap-2.5">
              <Award size={20} className="text-orange-400" />
              <span>Review Jawaban (10 Soal Lengkap)</span>
            </h3>

            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
              {quizQuestions.map((questionItem, i) => {
                const userAns = answers[i]
                const isItemCorrect = userAns === questionItem.correctIndex

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className={`rounded-2xl p-4 border-l-4 transition-all ${
                      isItemCorrect
                        ? 'border-emerald-500 bg-emerald-950/20'
                        : 'border-red-500 bg-red-950/20'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <div
                        className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold text-xs ${
                          isItemCorrect ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                      >
                        {isItemCorrect ? <CheckCircle size={14} /> : <XCircle size={14} />}
                      </div>
                      <p className="text-white text-sm font-semibold leading-relaxed">
                        <span className="text-blue-300 mr-2">#{i + 1}</span>
                        {questionItem.question}
                      </p>
                    </div>

                    <div className="pl-9 space-y-1">
                      {userAns !== null && (
                        <p
                          className={`text-xs ${
                            isItemCorrect ? 'text-emerald-300' : 'text-red-300'
                          }`}
                        >
                          Jawabanmu: {questionItem.options[userAns]}
                        </p>
                      )}
                      {!isItemCorrect && (
                        <p className="text-emerald-300 text-xs font-semibold">
                          ✓ Kunci Jawaban Benar: {questionItem.options[questionItem.correctIndex]}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </OneUICard>

          {/* Action Button Controls in One UI style */}
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                resetQuiz()
                navigate('/kuis')
              }}
              className="flex items-center justify-center gap-2.5 p-4 rounded-full glass-dark border border-white/15 text-blue-200 font-bold text-sm hover:text-white hover:bg-white/15 transition-all shadow-md"
            >
              <RotateCcw size={18} />
              <span>Ulangi Kuis</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                resetQuiz()
                navigate('/materi')
              }}
              className="flex items-center justify-center gap-2.5 p-4 rounded-full glass-dark border border-white/15 text-blue-200 font-bold text-sm hover:text-white hover:bg-white/15 transition-all shadow-md"
            >
              <BookOpen size={18} />
              <span>Kembali ke Materi</span>
            </motion.button>
          </div>

          {/* Proceed to Completion Page */}
          <div className="text-center pt-2">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/selesai')}
              className="btn-primary inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white font-black text-base px-10 py-4 rounded-full shadow-[0_10px_35px_rgba(255,146,41,0.4)] border border-orange-400/40"
            >
              <span>🎉 Lanjut ke Halaman Selesai</span>
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
  )
}
