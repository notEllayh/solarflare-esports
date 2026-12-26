import { useState, useEffect } from 'react'
import SlfLogo from '../assets/Logos/RedLogo.png';

interface SplashScreenProps {
  onComplete: () => void
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit'>('enter')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 20)

    // Phase transitions
    const holdTimer = setTimeout(() => setPhase('hold'), 400)
    const exitTimer = setTimeout(() => setPhase('exit'), 1800)
    const doneTimer = setTimeout(() => onComplete(), 2300)

    return () => {
      clearInterval(progressInterval)
      clearTimeout(holdTimer)
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <div
      className="fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: '#0e0e10',
        opacity:    phase === 'exit' ? 0 : 1,
        transform:  phase === 'exit' ? 'scale(1.04)' : 'scale(1)',
        transition: phase === 'exit' ? 'opacity 0.5s ease, transform 0.5s ease' : 'none',
      }}
    >
      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center"
        style={{
          opacity:    phase === 'enter' ? 0 : 1,
          transform:  phase === 'enter' ? 'translateY(16px)' : 'translateY(0)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}
      >
        {/* Logo mark */}
        <div>
            <img src={SlfLogo} alt="Solar Flare Logo" className="w-16 h-16 mb-6" />
        </div>

        {/* Wordmark */}
        <h1
          className="font-condensed font-black uppercase tracking-widest text-white mb-2"
          style={{ fontSize: 'clamp(32px, 6vw, 56px)' }}
        >
          Solar Flare
        </h1>
        <p className="text-[12px] font-semibold tracking-[0.2em] uppercase mb-12" style={{ color: "#aaaaaa" }}>
          Esports
        </p>

        {/* Progress bar */}
        <div className="w-48 h-1 overflow-hidden" style={{ backgroundColor: '#2a2a2e' }}>
          <div
            className="h-full transition-all duration-100 ease-linear"
            style={{
              width: `${progress}%`,
              backgroundColor: '#FF6A00',
            }}
          />
        </div>

        {/* Loading text */}
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mt-4" style={{ color: "#777777" }}>
          {progress < 100 ? 'Loading...' : 'Ready'}
        </p>
      </div>

      {/* Corner accents */}
      <div
        className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 pointer-events-none"
        style={{ borderColor: '#FF6A00' }}
      />
      <div
        className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 pointer-events-none"
        style={{ borderColor: '#FF6A00' }}
      />
      <div
        className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 pointer-events-none"
        style={{ borderColor: '#FF6A00' }}
      />
      <div
        className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 pointer-events-none"
        style={{ borderColor: '#FF6A00' }}
      />

      {/* Bottom tagline */}
      <p
        className="absolute bottom-10 text-[11px] font-semibold tracking-[0.15em] uppercase pointer-events-none"
        style={{
          color: '#777777',
          opacity: phase === 'hold' ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      >
        Born to compete. Built to win.
      </p>
    </div>
  )
} 