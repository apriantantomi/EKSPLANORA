import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Hash, MapPin, Phone, Mail, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import PageLayout from '../components/PageLayout'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import StepButtons from '../components/StepButtons'

// Ganti foto mahasiswa dengan mengganti berkas di folder src/assets/profil/ (salinan dari folder ASSET/)
import fotoNinda from '../assets/profil/ninda.jpeg'
import fotoNaswa from '../assets/profil/naswa.jpeg'
import fotoDanty from '../assets/profil/danty.jpeg'
import fotoBunga from '../assets/profil/bunga.jpeg'
import fotoAprian from '../assets/profil/aprian.jpeg'

interface DeveloperProfile {
  id: number
  nama: string
  nim: string
  alamat: string
  hp: string
  email: string
  foto?: string
}

const developers: DeveloperProfile[] = [
  {
    id: 1,
    nama: 'Ninda Annisauth Thohir',
    nim: '25112104067',
    alamat: 'Perumahan Pusaka Kemantren, Ds. Mantren, Kec. Karangrejo Magetan',
    hp: '085604782901',
    email: '25112104067@mhs.unesa.ac.id',
    foto: fotoNinda,
  },
  {
    id: 2,
    nama: 'Diamantina Naswa Ferissa',
    nim: '25112104082',
    alamat:
      'Grand Residance City, Cluster Senopati CA25/07 RT001/RW015 Kec. Setu Kab. Bekasi Jawa Barat',
    hp: '085863809533',
    email: '25112104082@mhs.unesaa.ac.id',
    foto: fotoNaswa,
  },
  {
    id: 3,
    nama: 'Danty Yuana Zahrotulwahida',
    nim: '25112104085',
    alamat:
      'Gang Sampakan II, RT.1/RW.2, Dukuh Karanganyar, Jenangan, Kab. Ponorogo, Jawa Timur, ID 63492',
    hp: '083119833072',
    email: '25112104085@mhs.unesa.ac.id',
    foto: fotoDanty,
  },
  {
    id: 4,
    nama: 'Bunga Agustina Alfaidah',
    nim: '25112104086',
    alamat: 'Sukolilo, RT.26/08, Jiwan, Kab. Madiun',
    hp: '0895396135045',
    email: '25112104086@mhs.unesa.ac.id',
    foto: fotoBunga,
  },
  {
    id: 5,
    nama: 'Aprian Tantomi',
    nim: '25112104088',
    alamat: 'Kota Bogor, RT 05/RW 11',
    hp: '087762945021',
    email: '25112104088@mhs.unesa.ac.id',
    foto: fotoAprian,
  },
]

function StudentPhoto({ src, alt }: { src?: string; alt: string }) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-navy-800 dark:to-navy-900 text-slate-500 dark:text-blue-300 p-4 text-center">
        <div className="w-16 h-16 rounded-full bg-white/70 dark:bg-white/10 flex items-center justify-center mb-2 shadow-inner">
          <User size={32} className="text-orange-500 dark:text-orange-400" />
        </div>
        <span className="text-[11px] font-semibold opacity-80">Foto Mahasiswa</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  )
}

export default function ProfilPengembangPage() {
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto px-5 sm:px-6 py-6 md:py-10">
        <OneUIHeading
          badge="Tim Mahasiswa Pengembang"
          badgeIcon="👩‍🎓"
          title="Profil Pengembang EKSPLANORA"
          subtitle="Mengenal tim mahasiswa penyusun platform edukasi interaktif Teks Eksplanasi Gunung Meletus."
          gradientWords={['Pengembang', 'EKSPLANORA']}
          align="center"
          size="lg"
        />

        {/* Summary pill */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 glass-dark border border-slate-200/80 dark:border-white/15 rounded-full px-5 py-2 text-xs font-bold text-slate-700 dark:text-blue-200 shadow-sm">
            <Users size={15} className="text-orange-500 dark:text-orange-400" />
            <span>Kelompok 5 • 5 Mahasiswa Pengembang</span>
          </div>
        </motion.div>

        {/* 5 Vertical Developer Profile Cards */}
        <div className="flex flex-col gap-6">
          {developers.map((dev, idx) => (
            <motion.div
              key={dev.nim}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <OneUICard
                variant="solid"
                hoverElevate={true}
                className="group !p-5 sm:!p-6 md:!p-7 border border-slate-200/90 dark:border-white/12 shadow-[0_10px_32px_rgba(15,23,42,0.06)] dark:shadow-[0_12px_34px_rgba(0,0,0,0.32)]"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 sm:gap-7">
                  {/* Left: Proportional Student Photo */}
                  <div className="w-40 aspect-[4/5] sm:w-44 md:w-48 flex-shrink-0 rounded-[22px] overflow-hidden border-2 border-orange-500/30 dark:border-orange-400/25 shadow-md bg-slate-100 dark:bg-navy-900">
                    <StudentPhoto src={dev.foto} alt={`Foto ${dev.nama}`} />
                  </div>

                  {/* Right: Identity Details */}
                  <div className="flex-1 min-w-0 w-full flex flex-col justify-center">
                    {/* Role Badge */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-orange-500/15 to-amber-500/15 border border-orange-500/30 text-orange-600 dark:text-orange-400 text-xs font-extrabold tracking-wide">
                        Mahasiswa {dev.id}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-500/20 dark:border-white/10 text-blue-700 dark:text-blue-200 text-[11px] font-semibold">
                        Pengembang EKSPLANORA
                      </span>
                    </div>

                    {/* Name with icon */}
                    <div className="flex items-start gap-2.5 mb-4 justify-center sm:justify-start text-center sm:text-left">
                      <div className="w-7 h-7 rounded-lg bg-orange-500/15 flex items-center justify-center text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5 hidden sm:flex">
                        <User size={15} />
                      </div>
                      <h2 className="text-xl md:text-2xl font-black text-navy-900 dark:text-white leading-snug break-words">
                        {dev.nama}
                      </h2>
                    </div>

                    {/* Identity Fields */}
                    <div className="space-y-2.5 text-sm">
                      {/* NIM */}
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-blue-300 flex-shrink-0">
                          <Hash size={14} />
                        </div>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-blue-300/70 block leading-none mb-1">
                            NIM
                          </span>
                          <span className="font-bold text-navy-900 dark:text-blue-100 break-words">
                            {dev.nim}
                          </span>
                        </div>
                      </div>

                      {/* Alamat */}
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                          <MapPin size={14} />
                        </div>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-blue-300/70 block leading-none mb-1">
                            Alamat
                          </span>
                          <p className="text-slate-700 dark:text-blue-100/90 font-medium leading-relaxed break-words">
                            {dev.alamat}
                          </p>
                        </div>
                      </div>

                      {/* Nomor HP & Email responsive row */}
                      <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                        {/* Nomor HP */}
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-orange-600 dark:text-orange-400 flex-shrink-0">
                            <Phone size={14} />
                          </div>
                          <div className="min-w-0 flex-1 pt-0.5">
                            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-blue-300/70 block leading-none mb-1">
                              Nomor HP
                            </span>
                            <a
                              href={`tel:${dev.hp}`}
                              className="font-semibold text-slate-700 dark:text-blue-100 hover:text-orange-600 dark:hover:text-orange-400 transition-colors break-words"
                            >
                              {dev.hp}
                            </a>
                          </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-amber-600 dark:text-amber-400 flex-shrink-0">
                            <Mail size={14} />
                          </div>
                          <div className="min-w-0 flex-1 pt-0.5">
                            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-blue-300/70 block leading-none mb-1">
                              Email
                            </span>
                            <a
                              href={`mailto:${dev.email}`}
                              className="font-semibold text-blue-700 dark:text-blue-200 hover:text-orange-600 dark:hover:text-orange-400 transition-colors break-all"
                            >
                              {dev.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </OneUICard>
            </motion.div>
          ))}
        </div>

        {/* Consistent Navigation Footer */}
        <StepButtons
          onPrev={() => navigate('/beranda')}
          onNext={() => navigate('/materi')}
          prevLabel="Kembali ke Beranda"
          nextLabel="Pelajari Materi"
        />
      </div>
    </PageLayout>
  )
}
