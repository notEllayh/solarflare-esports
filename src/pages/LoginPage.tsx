import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import SEO from '../components/SEO'
import AuthLayout, { AuthError, authButton, authInput, authLabel } from '../components/AuthLayout'

export default function LoginPage() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const { signIn } = useAuth()
  const navigate   = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO url="/login" title="Login" noIndex />

      <AuthLayout
        eyebrow="Sign In"
        title="Welcome Back"
        subtitle="Sign in to your Solar Flare account."
      >
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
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
              placeholder="Your password"
              className={authInput}
              required
            />
          </div>

          <div className="flex justify-end -mt-2">
            <Link
              to="/forgot-password"
              className="text-[12px] font-bold uppercase tracking-[0.08em] hover:underline"
              style={{ color: '#FF6A00' }}
            >
              Forgot password?
            </Link>
          </div>

          {error && <AuthError message={error} />}

          <button type="submit" disabled={loading} className={authButton}>
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-[#0e0e10]/30 border-t-[#0e0e10] rounded-full animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="text-center text-[13px] mt-6" style={{ color: '#aaaaaa' }}>
          Don't have an account?{' '}
          <Link to="/signup" className="font-bold hover:underline" style={{ color: '#FF6A00' }}>
            Sign up
          </Link>
        </p>
      </AuthLayout>
    </>
  )
}
