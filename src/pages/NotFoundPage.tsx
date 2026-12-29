import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <>
      <SEO
        url="/404"
        title="Page Not Found"
        description="The page you are looking for does not exist. Return to the homepage."
      />
      <div
        className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-17"
        style={{ backgroundColor: '#0e0e10' }}
      >
        <span
          className="inline-block text-[11px] font-black tracking-[0.2em] uppercase px-3 py-1.5 mb-6"
          style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
        >
          Error 404
        </span>
        <span
          className="font-condensed font-black text-[82px] md:text-[200px] leading-none"
          style={{ color: '#FF6A00' }}
        >
          404
        </span>
        <h1 className="font-condensed font-black text-[24px] md:text-[36px] uppercase text-white mt-2 mb-4">
          Page Not Found
        </h1>
        <p className="text-[15px] max-w-sm leading-relaxed mb-10" style={{ color: '#aaaaaa' }}>
          This page doesn't exist or has moved. Head back to the main page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-9 py-4 text-[13px] font-black tracking-[0.14em] uppercase transition-colors duration-200 hover:bg-[#FFB800]"
            style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
          >
            Back to Home
          </Link>
          <Link
            to="/teams"
            className="px-9 py-4 text-[13px] font-black tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-[#2a2a2e]"
            style={{ backgroundColor: '#1a1a1d', border: '2px solid #3a3a3f' }}
          >
            Meet the Teams
          </Link>
        </div>
      </div>
    </>
  )
}
