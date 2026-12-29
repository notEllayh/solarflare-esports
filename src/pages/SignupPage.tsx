import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import SEO from '../components/SEO'
import AuthLayout, { AuthError, authButton, authInput, authLabel } from '../components/AuthLayout'

export default function SignupPage() {
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState(false)
  const { signUp } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)
    try {
      await signUp(email, password, name)
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO url="/signup" title="Sign Up" noIndex />

      <AuthLayout
        eyebrow="Join Us"
        title="Join Solar Flare"
        subtitle="Create your account and join the community."
      >
        {success ? (
          <div className="flex flex-col items-center text-center py-4">
            <div
              className="w-14 h-14 flex items-center justify-center mb-5"
              style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
            >
              <Check size={28} strokeWidth={3} />
            </div>
            <h3 className="font-condensed font-black text-[26px] uppercase text-white mb-3">
              Check Your Email
            </h3>
            <p className="text-[14px] leading-relaxed mb-6" style={{ color: '#aaaaaa' }}>
              We sent a confirmation link to <span className="text-white">{email}</span>. Click it to activate your account.
            </p>
            <Link
              to="/login"
              className="text-[12px] font-black tracking-[0.14em] uppercase px-8 py-3.5 hover:bg-[#FFB800] transition-colors duration-200"
              style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
            >
              Go to Login
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex flex-col gap-2 mb-6">
              {[
                '10% off your first shop order',
                'Early access to new jersey drops',
                'Saved size, name and number for fast reorders',
                'Founding Fan badge for early members',
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-[14px] text-white">
                  <span
                    className="w-5 h-5 shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: '#FF6A00', color: '#0e0e10', borderRadius: '9999px' }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label className={authLabel}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className={authInput}
                  required
                />
              </div>

              <div>
                <label className={authLabel}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={authInput}
                  required
                />
              </div>

              <div>
                <label className={authLabel}>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  className={authInput}
                  required
                />
              </div>

              <div>
                <label className={authLabel}>Confirm Password</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Repeat your password"
                  className={authInput}
                  required
                />
              </div>

              {error && <AuthError message={error} />}

              <button type="submit" disabled={loading} className={authButton}>
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#0e0e10]/30 border-t-[#0e0e10] rounded-full animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            <p className="text-center text-[13px] mt-6" style={{ color: '#aaaaaa' }}>
              Already have an account?{' '}
              <Link to="/login" className="font-bold hover:underline" style={{ color: '#FF6A00' }}>
                Sign in
              </Link>
            </p>
          </>
        )}
      </AuthLayout>
    </>
  )
}
