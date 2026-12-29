import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

const SIZE = 56
const STROKE = 4
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ScrollToTop() {
  const [visible, setVisible]   = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setVisible(window.scrollY > 400)
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-40 rounded-full flex items-center justify-center transition-opacity duration-300 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      style={{ width: SIZE, height: SIZE, backgroundColor: '#1a1a1d' }}
    >
      {/* Progress ring: fills as you scroll down the page */}
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#3a3a3f"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#FF6A00"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>

      {/* Centre: fills orange on hover */}
      <span
        className="relative flex items-center justify-center rounded-full transition-colors duration-200 bg-[#0e0e10] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-[#0e0e10]"
        style={{ width: SIZE - 14, height: SIZE - 14 }}
      >
        <ArrowUp
          size={22}
          strokeWidth={3}
          className="transition-transform duration-200 group-hover:-translate-y-0.5"
        />
      </span>
    </button>
  )
}
