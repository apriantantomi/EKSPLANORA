import { HashRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import IntroPage from './pages/IntroPage'
import HomePage from './pages/HomePage'
import MateriPage from './pages/MateriPage'
import PengertianPage from './pages/PengertianPage'
import StrukturPage from './pages/StrukturPage'
import ContohPage from './pages/ContohPage'
import InformasiPage from './pages/InformasiPage'
import VisualisasiPage from './pages/VisualisasiPage'
import KeputusanPage from './pages/KeputusanPage'
import KuisPage from './pages/KuisPage'
import HasilKuisPage from './pages/HasilKuisPage'
import SelesaiPage from './pages/SelesaiPage'
import ProfilPengembangPage from './pages/ProfilPengembangPage'
import { QuizProvider } from './context/QuizContext'
import { ThemeProvider } from './context/ThemeContext'
import { AudioProvider } from './context/AudioContext'
import SmoothScroll from './components/SmoothScroll'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AudioProvider>
          <QuizProvider>
            <SmoothScroll>
              <HashRouter>
                <Routes>
                  <Route path="/" element={<IntroPage />} />
                  <Route path="/beranda" element={<HomePage />} />
                  <Route path="/materi" element={<MateriPage />} />
                  <Route path="/materi/pengertian" element={<PengertianPage />} />
                  <Route path="/materi/struktur" element={<StrukturPage />} />
                  <Route path="/materi/contoh" element={<ContohPage />} />
                  <Route path="/materi/informasi" element={<InformasiPage />} />
                  <Route path="/visualisasi" element={<VisualisasiPage />} />
                  <Route path="/keputusan" element={<KeputusanPage />} />
                  <Route path="/kuis" element={<KuisPage />} />
                  <Route path="/hasil-kuis" element={<HasilKuisPage />} />
                  <Route path="/selesai" element={<SelesaiPage />} />
                  <Route path="/profil" element={<ProfilPengembangPage />} />
                </Routes>
              </HashRouter>
            </SmoothScroll>
          </QuizProvider>
        </AudioProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App
