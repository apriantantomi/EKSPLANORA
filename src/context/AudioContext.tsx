import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import bgmSrc from '../assets/bgm/backsound.mp3'
import buttonSrc from '../assets/bgm/button.mp3'
import correctSrc from '../assets/bgm/correct.mp3'
import wrongSrc from '../assets/bgm/wrong.mp3'

// Fix data URI MIME type if Vite inlines as video/mpeg instead of audio/mpeg
function fixAudioMime(src: string): string {
  if (typeof src === 'string' && src.startsWith('data:video/mpeg;')) {
    return src.replace('data:video/mpeg;', 'data:audio/mpeg;')
  }
  return src
}

const resolvedBgm = fixAudioMime(bgmSrc)
const resolvedButton = fixAudioMime(buttonSrc)
const resolvedCorrect = fixAudioMime(correctSrc)
const resolvedWrong = fixAudioMime(wrongSrc)

interface AudioContextType {
  isBgmPlaying: boolean
  isMuted: boolean
  toggleBgm: () => void
  playBgm: () => void
  pauseBgm: () => void
  playButtonSound: () => void
  playCorrectSound: () => void
  playWrongSound: () => void
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false)
  const [isMuted, setIsMuted] = useState<boolean>(false)

  const bgmRef = useRef<HTMLAudioElement | null>(null)
  const buttonSfxRef = useRef<HTMLAudioElement | null>(null)
  const correctSfxRef = useRef<HTMLAudioElement | null>(null)
  const wrongSfxRef = useRef<HTMLAudioElement | null>(null)
  const userManuallyPausedRef = useRef<boolean>(false)

  // Initialize audio elements once
  useEffect(() => {
    try {
      const bgm = new Audio(resolvedBgm)
      bgm.loop = true
      bgm.volume = 0.35 // comfortable background level
      bgmRef.current = bgm

      const btn = new Audio(resolvedButton)
      btn.volume = 0.65
      buttonSfxRef.current = btn

      const correct = new Audio(resolvedCorrect)
      correct.volume = 0.8
      correctSfxRef.current = correct

      const wrong = new Audio(resolvedWrong)
      wrong.volume = 0.8
      wrongSfxRef.current = wrong

      // Autoplay attempt on any initial user touch or keypress
      const unlockAudio = () => {
        if (!userManuallyPausedRef.current && bgmRef.current && bgmRef.current.paused) {
          bgmRef.current.play().then(() => {
            setIsBgmPlaying(true)
            setIsMuted(false)
          }).catch((err) => {
            console.log('Autoplay unlock pending user click:', err)
          })
        }
      }

      window.addEventListener('click', unlockAudio, { once: true, passive: true })
      window.addEventListener('keydown', unlockAudio, { once: true, passive: true })
      window.addEventListener('touchstart', unlockAudio, { once: true, passive: true })

      return () => {
        if (bgmRef.current) {
          bgmRef.current.pause()
          bgmRef.current = null
        }
        window.removeEventListener('click', unlockAudio)
        window.removeEventListener('keydown', unlockAudio)
        window.removeEventListener('touchstart', unlockAudio)
      }
    } catch (e) {
      console.warn('Audio initialization warning:', e)
    }
  }, [])

  // Global click listener to automatically play button SFX on any button/link click
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      // Don't play button sound if clicked on specific audio controller toggle
      if (target.closest('[data-no-sfx]')) return

      const clickable = target.closest('button, a, [role="button"], input[type="button"], input[type="submit"]')
      if (clickable) {
        // Also ensure BGM starts if not paused manually
        if (!userManuallyPausedRef.current && bgmRef.current && bgmRef.current.paused) {
          bgmRef.current.play().then(() => {
            setIsBgmPlaying(true)
            setIsMuted(false)
          }).catch(() => {})
        }
        playButtonSound()
      }
    }

    window.addEventListener('click', handleGlobalClick, { capture: true })
    return () => window.removeEventListener('click', handleGlobalClick, { capture: true })
  }, [])

  const playBgm = () => {
    userManuallyPausedRef.current = false
    if (bgmRef.current) {
      bgmRef.current.muted = false
      bgmRef.current.currentTime = bgmRef.current.currentTime || 0
      bgmRef.current.play().then(() => {
        setIsBgmPlaying(true)
        setIsMuted(false)
      }).catch((err) => {
        console.warn('Cannot play BGM:', err)
      })
    }
  }

  const pauseBgm = () => {
    userManuallyPausedRef.current = true
    if (bgmRef.current) {
      bgmRef.current.pause()
      setIsBgmPlaying(false)
      setIsMuted(true)
    }
  }

  const toggleBgm = () => {
    if (isBgmPlaying) {
      pauseBgm()
    } else {
      playBgm()
    }
  }

  const playButtonSound = () => {
    try {
      if (buttonSfxRef.current) {
        buttonSfxRef.current.currentTime = 0
        buttonSfxRef.current.play().catch((err) => {
          console.log('Button SFX play error:', err)
        })
      }
    } catch {}
  }

  const playCorrectSound = () => {
    try {
      if (correctSfxRef.current) {
        correctSfxRef.current.currentTime = 0
        correctSfxRef.current.play().catch((err) => {
          console.log('Correct SFX play error:', err)
        })
      }
    } catch {}
  }

  const playWrongSound = () => {
    try {
      if (wrongSfxRef.current) {
        wrongSfxRef.current.currentTime = 0
        wrongSfxRef.current.play().catch((err) => {
          console.log('Wrong SFX play error:', err)
        })
      }
    } catch {}
  }

  return (
    <AudioContext.Provider
      value={{
        isBgmPlaying,
        isMuted,
        toggleBgm,
        playBgm,
        pauseBgm,
        playButtonSound,
        playCorrectSound,
        playWrongSound,
      }}
    >
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}
