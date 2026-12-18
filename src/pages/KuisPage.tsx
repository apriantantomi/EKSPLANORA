import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, AlertCircle, CheckCircle, XCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useQuiz, quizQuestions } from '../context/QuizContext'
import { useAudio } from '../context/AudioContext'
import OneUICard from '../components/OneUICard'

export default function KuisPage() {
  const navigate = useNavigate()
  const { quizState, setAnswer, setCurrentQuestion, submitQuiz, resetQuiz } = useQuiz()
  const { playCorrectSound, playWrongSound } = useAudio()
  const { answers, currentQuestion, submitted } = quizState

  const [showFeedback, setShowFeedback] = useState(false)
  const [feedbackAnswer, setFeedbackAnswer] = useState<number | null>(null)
  const [alertShake, setAlertShake] = useState(false)

  const q = quizQuestions[currentQuestion]
  const totalQ = quizQuestions.length
  const selectedAnswer = answers[currentQuestion]
  const isCorrect = feedbackAnswer !== null && feedbackAnswer === q.correctIndex

  useEffect(() => {
    setShowFeedback(false)
    setFeedbackAnswer(null)
  }, [currentQuestion])

  useEffect(() => {
    if (submitted) navigate('/hasil-kuis')
  }, [submitted, navigate])

  const handleSelectAnswer = (index: number) => {
    if (showFeedback) return
    setAnswer(currentQuestion, index)
  }

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) {
      setAlertShake(true)
      setTimeout(() => setAlertShake(false), 500)
      return
    }
    setFeedbackAnswer(selectedAnswer)
    setShowFeedback(true)

    if (selectedAnswer === q.correctIndex) {
      playCorrectSound()
    } else {
      playWrongSound()
    }
  }

  const handleNext = () => {
    if (currentQuestion < totalQ - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      submitQuiz()
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const answeredCount = answers.filter((a) => a !== null).length
  const progress = ((currentQuestion + 1) / totalQ) * 100

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-[#060e28] dark:via-[#0a1a45] dark:to-[#132861] p-4 md:p-8 text-navy-900 dark:text-white selection:bg-orange-500 selection:text-white transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        {/* Header pill bar */}
        <OneUICard className="!p-4 md:!p-5 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-xl shadow-md">
              📝
            </div>
            <div>
              <h1 className="text-white font-extrabold text-base md:text-lg">
                Kuis Pemahaman
              </h1>
              <p className="text-blue-300 text-xs font-medium">Teks Eksplanasi Gunung Meletus</p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-orange-400 font-black text-xl md:text-2xl">
              {currentQuestion + 1}
              <span className="text-blue-400 text-sm font-normal">/{totalQ}</span>
            </div>
            <span className="text-blue-300 text-[11px] font-semibold">{answeredCount} dari 10 dijawab</span>
          </div>
        </OneUICard>

        {/* Progress bar One UI */}
        <div className="mb-6">
          <div className="h-2.5 bg-navy-800 rounded-full overflow-hidden border border-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-blue-300 font-medium mt-1.5">
            <span>Pertanyaan ke-{currentQuestion + 1}</span>
            <span>{Math.round(progress)}% Selesai</span>
          </div>
        </div>

        {/* Question Navigation Number Pills */}
        <div className="flex gap-2 mb-6 flex-wrap justify-center sm:justify-start">
          {quizQuestions.map((_, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setCurrentQuestion(i)
                setShowFeedback(false)
                setFeedbackAnswer(null)
              }}
              className={`w-9 h-9 rounded-2xl text-xs font-bold transition-all ${i === currentQuestion
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/35 border border-orange-400/50 scale-105'
                  : answers[i] !== null
                    ? 'bg-emerald-900/40 text-emerald-300 border border-emerald-500/30'
                    : 'glass-dark border border-white/10 text-blue-300 hover:text-white'
                }`}
            >
              {i + 1}
            </motion.button>
          ))}
        </div>

        {/* Main Question One UI Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <OneUICard variant="solid" className="!p-6 md:!p-8 mb-6 border border-white/15">
              {/* Question title & label */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 font-extrabold text-sm">
                  {currentQuestion + 1}
                </div>
                <div>
                  <span className="text-orange-400 text-[11px] font-black uppercase tracking-wider">
                    Soal {currentQuestion + 1} dari {totalQ}
                  </span>
                  <p className="text-blue-300 text-xs">Pilihlah salah satu jawaban paling tepat</p>
                </div>
              </div>

              {/* Question text */}
              <h2 className="text-white text-lg md:text-xl font-bold leading-relaxed mb-6">
                {q.question}
              </h2>

              {/* Answer Options */}
              <div className="space-y-3">
                {q.options.map((option, i) => {
                  const isSelected = selectedAnswer === i
                  const isThisCorrect = i === q.correctIndex
                  const letters = ['A', 'B', 'C', 'D']

                  let btnClass =
                    'w-full text-left p-4 rounded-[20px] transition-all flex items-start gap-3.5 border '

                  if (showFeedback) {
                    if (isThisCorrect) {
                      btnClass += 'border-emerald-500 bg-emerald-950/40 text-emerald-200 '
                    } else if (isSelected && !isThisCorrect) {
                      btnClass += 'border-red-500 bg-red-950/40 text-red-200 '
                    } else {
                      btnClass += 'border-white/5 opacity-50 cursor-not-allowed '
                    }
                  } else {
                    if (isSelected) {
                      btnClass +=
                        'border-orange-500 bg-gradient-to-r from-orange-500/20 to-red-500/20 shadow-md shadow-orange-500/10 text-white font-semibold '
                    } else {
                      btnClass +=
                        'glass-dark border-white/10 hover:border-orange-500/30 hover:bg-white/10 text-blue-100 '
                    }
                  }

                  return (
                    <motion.button
                      key={i}
                      whileHover={!showFeedback ? { scale: 1.01, x: 2 } : undefined}
                      whileTap={!showFeedback ? { scale: 0.985 } : undefined}
                      onClick={() => handleSelectAnswer(i)}
                      disabled={showFeedback}
                      className={btnClass}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors ${showFeedback
                            ? isThisCorrect
                              ? 'bg-emerald-500 text-white'
                              : isSelected
                                ? 'bg-red-500 text-white'
                                : 'bg-navy-800 text-blue-400'
                            : isSelected
                              ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                              : 'bg-navy-800 text-blue-300'
                          }`}
                      >
                        {showFeedback ? (
                          isThisCorrect ? (
                            <CheckCircle size={15} />
                          ) : isSelected ? (
                            <XCircle size={15} />
                          ) : (
                            letters[i]
                          )
                        ) : (
                          letters[i]
                        )}
                      </div>
                      <span className="text-sm md:text-base leading-relaxed pt-1">
                        {option}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {/* Warning message if unselected */}
              {selectedAnswer === null && alertShake && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 glass-dark border border-red-500/40 rounded-2xl p-3 flex items-center gap-2.5"
                >
                  <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
                  <span className="text-red-300 text-xs font-semibold">
                    Harap tentukan satu pilihan jawaban sebelum memeriksa!
                  </span>
                </motion.div>
              )}

              {/* Feedback Box One UI Card */}
              {showFeedback && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-6 rounded-2xl p-5 border-2 ${isCorrect
                      ? 'border-emerald-500/60 bg-emerald-950/30'
                      : 'border-red-500/60 bg-red-950/30'
                    }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    {isCorrect ? (
                      <CheckCircle size={20} className="text-emerald-400" />
                    ) : (
                      <XCircle size={20} className="text-red-400" />
                    )}
                    <h4
                      className={`font-black text-base ${isCorrect ? 'text-emerald-400' : 'text-red-400'
                        }`}
                    >
                      {isCorrect ? '🎉 Jawaban tepat!' : '❌ Jawaban kurang tepat.'}
                    </h4>
                  </div>

                  <p className="text-blue-100 text-sm leading-relaxed">{q.explanation}</p>

                  {!isCorrect && (
                    <p className="text-emerald-300 text-xs font-bold mt-2.5">
                      ✓ Kunci Jawaban: {q.options[q.correctIndex]}
                    </p>
                  )}
                </motion.div>
              )}
            </OneUICard>
          </motion.div>
        </AnimatePresence>

        {/* Action Navigation Controls */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2 px-6 py-3.5 rounded-full glass-dark border border-white/15 text-blue-200 font-bold text-sm hover:text-white hover:bg-white/15 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
          >
            <ChevronLeft size={18} />
            <span>Sebelumnya</span>
          </motion.button>

          {!showFeedback ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheckAnswer}
              className="btn-primary flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white font-black text-sm shadow-[0_8px_25px_rgba(255,146,41,0.35)] border border-orange-400/40"
            >
              <span>Periksa Jawaban ✓</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              className="btn-primary flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white font-black text-sm shadow-[0_8px_25px_rgba(16,185,129,0.3)] border border-emerald-400/40"
            >
              <span>
                {currentQuestion < totalQ - 1 ? 'Soal Berikutnya →' : '🏆 Selesai & Lihat Skor'}
              </span>
              <ChevronRight size={18} />
            </motion.button>
          )}
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => {
              resetQuiz()
              navigate('/materi')
            }}
            className="text-blue-300 text-xs hover:text-white transition-colors underline underline-offset-4"
          >
            Batalkan Kuis & Kembali ke Materi
          </button>
        </div>
      </div>
    </div>
  )
}
