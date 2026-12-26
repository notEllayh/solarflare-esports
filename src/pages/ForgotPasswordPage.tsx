import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { supabase } from '../lib/supabase'
import SEO from '../components/SEO'
import AuthLayout, { AuthError, authButton, authInput, authLabel } from '../components/AuthLayout'

export default function ForgotPasswordPage() {
  const [email,   setEmail]   = useState('')
  const [sent,    setSent]    = useState(false)
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (error) throw new Error(error.message)
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO url="/forgot-password" title="Forgot Password" noIndex />

      <AuthLayout
        eyebrow="Account"
        title="Reset Password"
        subtitle="Enter your email and we'll send you a reset link."
      >
        {sent ? (
          <div className="text-center py-4">
            <h3 className="font-condensed font-black text-[24px] uppercase text-white mb-2">
              Check your email
            </h3>
            <p className="text-[14px] mb-6" style={{ color: '#aaaaaa' }}>
              We sent a password reset link to <span className="text-white">{email}</span>
            </p>
            <Link to="/login" className="font-bold text-[13px] uppercase tracking-[0.08em] hover:underline" style={{ color: '#FF6A00' }}>
              Back to login
            </Link>
          </div>
        ) : (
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

            {error && <AuthError message={error} />}

            <button type="submit" disabled={loading} className={authButton}>
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#0e0e10]/30 border-t-[#0e0e10] rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Reset Link'
              )}
            </button>

            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] hover:text-white transition-colors"
              style={{ color: '#aaaaaa' }}
            >
              <ArrowLeft size={14} /> Back to login
            </Link>
          </form>
        )}
      </AuthLayout>
    </>
  )
}
