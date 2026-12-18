import React, { createContext, useContext, useState } from 'react'

export interface Question {
  id: number
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    question: 'Apa yang dimaksud dengan teks eksplanasi?',
    options: [
      'Teks yang menceritakan kisah fiktif secara kronologis',
      'Teks yang menjelaskan bagaimana dan mengapa suatu fenomena dapat terjadi',
      'Teks yang berisi pendapat dan argumen penulis',
      'Teks yang menggambarkan keindahan alam secara puitis',
    ],
    correctIndex: 1,
    explanation: 'Teks eksplanasi adalah teks yang menjelaskan proses bagaimana dan mengapa suatu fenomena (alam, sosial, atau budaya) dapat terjadi secara logis dan berurutan.',
  },
  {
    id: 2,
    question: 'Manakah ciri khas utama dari teks eksplanasi?',
    options: [
      'Menggunakan kata-kata puitis dan kiasan',
      'Bersifat imajinatif dan fiktif',
      'Menjelaskan sebab-akibat suatu peristiwa secara sistematis',
      'Berisi cerita pengalaman pribadi penulis',
    ],
    correctIndex: 2,
    explanation: 'Ciri khas teks eksplanasi adalah menjelaskan hubungan sebab-akibat suatu peristiwa atau fenomena secara sistematis dan berurutan.',
  },
  {
    id: 3,
    question: 'Apa saja bagian utama dari struktur teks eksplanasi?',
    options: [
      'Pendahuluan, Isi, dan Penutup',
      'Orientasi, Komplikasi, dan Resolusi',
      'Pernyataan Umum, Deretan Penjelas, dan Interpretasi',
      'Abstrak, Argumen, dan Rekomendasi',
    ],
    correctIndex: 2,
    explanation: 'Struktur teks eksplanasi terdiri dari: Pernyataan Umum (pengenalan fenomena), Deretan Penjelas (urutan proses/sebab-akibat), dan Interpretasi (kesimpulan atau penutup).',
  },
  {
    id: 4,
    question: 'Fungsi bagian "Pernyataan Umum" dalam teks eksplanasi adalah...',
    options: [
      'Menyimpulkan seluruh isi teks',
      'Memberikan pendapat penulis tentang fenomena',
      'Memperkenalkan dan menggambarkan fenomena yang akan dijelaskan',
      'Menjelaskan proses terjadinya fenomena secara rinci',
    ],
    correctIndex: 2,
    explanation: 'Pernyataan Umum berfungsi sebagai pengantar yang memperkenalkan fenomena yang akan dibahas, memberikan gambaran umum sebelum penjelasan rinci.',
  },
  {
    id: 5,
    question: 'Apa fungsi "Deretan Penjelas" dalam teks eksplanasi tentang gunung meletus?',
    options: [
      'Menjelaskan keindahan gunung berapi',
      'Menyampaikan opini tentang bahaya gunung berapi',
      'Menjelaskan urutan proses dan sebab-akibat terjadinya erupsi secara rinci',
      'Memperkenalkan nama-nama gunung berapi di Indonesia',
    ],
    correctIndex: 2,
    explanation: 'Deretan Penjelas berisi penjelasan rinci tentang urutan proses terjadinya fenomena (dalam hal ini erupsi gunung berapi) secara kronologis dan kausal.',
  },
  {
    id: 6,
    question: 'Bagian "Interpretasi" dalam teks eksplanasi berisi...',
    options: [
      'Pengenalan topik yang akan dibahas',
      'Penjelasan proses fenomena secara bertahap',
      'Kesimpulan dan pandangan akhir tentang fenomena yang dibahas',
      'Daftar referensi sumber informasi',
    ],
    correctIndex: 2,
    explanation: 'Interpretasi adalah bagian penutup teks eksplanasi yang berisi kesimpulan, pandangan penulis, atau pemaknaan dari fenomena yang telah dijelaskan.',
  },
  {
    id: 7,
    question: 'Apa itu magma?',
    options: [
      'Batuan keras yang membentuk puncak gunung berapi',
      'Air panas yang keluar dari sumber air panas alami',
      'Batuan cair panas yang terdapat di dalam perut bumi',
      'Gas beracun yang dihasilkan dari aktivitas vulkanik',
    ],
    correctIndex: 2,
    explanation: 'Magma adalah batuan cair yang sangat panas (sekitar 700–1300°C) yang terdapat di dalam perut bumi. Ketika magma keluar ke permukaan, ia disebut lava.',
  },
  {
    id: 8,
    question: 'Mengapa magma dapat bergerak menuju permukaan bumi?',
    options: [
      'Karena terdorong oleh air hujan yang meresap ke dalam tanah',
      'Karena tekanan dari gas dan batuan di sekitarnya mendorong magma ke atas',
      'Karena pengaruh gravitasi bulan terhadap bumi',
      'Karena gempa bumi yang mengguncang lapisan tanah',
    ],
    correctIndex: 1,
    explanation: 'Magma bergerak ke atas karena tekanan yang sangat besar dari gas-gas terlarut dan batuan di sekitar kantung magma. Tekanan ini memaksa magma mencari jalan keluar melalui celah dan saluran vulkanik.',
  },
  {
    id: 9,
    question: 'Apa yang terjadi ketika tekanan di dalam gunung berapi meningkat sangat tinggi?',
    options: [
      'Gunung berapi akan menjadi dingin dan padam',
      'Magma akan berubah menjadi batuan keras',
      'Terjadi erupsi yaitu keluarnya magma, gas, dan material vulkanik melalui kawah',
      'Air di sekitar gunung akan menguap semuanya',
    ],
    correctIndex: 2,
    explanation: 'Ketika tekanan di dalam gunung berapi meningkat melebihi kekuatan batuan di atasnya, terjadilah erupsi atau letusan, di mana magma, gas, abu vulkanik, dan material lainnya keluar melalui kawah dengan kuat.',
  },
  {
    id: 10,
    question: 'Material apa saja yang dikeluarkan gunung berapi saat erupsi?',
    options: [
      'Hanya air panas dan uap',
      'Hanya lava dan abu vulkanik',
      'Lava, abu vulkanik, gas beracun, bom vulkanik, dan material piroklastik',
      'Hanya gas dan batuan kecil',
    ],
    correctIndex: 2,
    explanation: 'Saat erupsi, gunung berapi mengeluarkan berbagai material vulkanik, antara lain: lava (magma yang keluar), abu vulkanik, gas beracun (SO₂, CO₂, H₂S), bom vulkanik (batuan besar), dan awan panas (material piroklastik).',
  },
]

interface QuizState {
  answers: (number | null)[]
  currentQuestion: number
  score: number
  submitted: boolean
}

interface QuizContextType {
  quizState: QuizState
  setAnswer: (questionIndex: number, answerIndex: number) => void
  setCurrentQuestion: (index: number) => void
  submitQuiz: () => void
  resetQuiz: () => void
}

const QuizContext = createContext<QuizContextType | undefined>(undefined)

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [quizState, setQuizState] = useState<QuizState>({
    answers: new Array(quizQuestions.length).fill(null),
    currentQuestion: 0,
    score: 0,
    submitted: false,
  })

  const setAnswer = (questionIndex: number, answerIndex: number) => {
    setQuizState(prev => {
      const newAnswers = [...prev.answers]
      newAnswers[questionIndex] = answerIndex
      return { ...prev, answers: newAnswers }
    })
  }

  const setCurrentQuestion = (index: number) => {
    setQuizState(prev => ({ ...prev, currentQuestion: index }))
  }

  const submitQuiz = () => {
    const score: number = quizState.answers.reduce((acc: number, answer, index) => {
      if (answer === quizQuestions[index].correctIndex) return acc + 1
      return acc
    }, 0)
    setQuizState(prev => ({ ...prev, score, submitted: true }))
  }

  const resetQuiz = () => {
    setQuizState({
      answers: new Array(quizQuestions.length).fill(null),
      currentQuestion: 0,
      score: 0,
      submitted: false,
    })
  }

  return (
    <QuizContext.Provider value={{ quizState, setAnswer, setCurrentQuestion, submitQuiz, resetQuiz }}>
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) throw new Error('useQuiz must be used within QuizProvider')
  return context
}
