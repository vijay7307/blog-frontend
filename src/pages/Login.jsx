import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import LoginForm from '@/components/LoginForm'
import PageShell from '@/components/PageShell'
import { useAuth } from '@/context/AuthContext'

function Login() {
  const MotionSection = motion.section
  const navigate = useNavigate()
  const location = useLocation()
  const { login, authLoading } = useAuth()
  const [submitError, setSubmitError] = useState('')

  const destination = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = async (values) => {
    setSubmitError('')

    try {
      await login(values)
      toast.success('Welcome back.')
      navigate(destination, { replace: true })
    } catch (error) {
      const message = getApiErrorMessage(error, 'Unable to sign in right now.')
      setSubmitError(message)
      toast.error(message)
    }
  }

  return (
    <PageShell className="mx-auto max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <MotionSection
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[36px] bg-[#17120e] p-8 text-white shadow-[0_32px_80px_rgba(23,18,14,0.18)] sm:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,163,72,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,90,60,0.16),transparent_34%)]" />
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.32em] text-white/60">
              Writer access
            </p>
            <h1 className="mt-6 font-editorial text-[clamp(3.2rem,6vw,5.6rem)] leading-[0.92] text-balance">
              Step back into your editorial studio.
            </h1>
            <p className="mt-6 max-w-md text-sm leading-8 text-white/70">
              Review your posts, create fresh entries, and keep every publishing move
              protected behind a smooth authentication flow.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                'JWT session storage with automatic request attachment.',
                'Protected routes that redirect cleanly after login.',
                'Reusable forms paired with deliberate motion and feedback.',
                'A dashboard designed for focused author management.',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[28px] border border-white/10 bg-white/10 p-4 text-sm leading-7 text-white/72"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="glass-panel p-6 sm:p-8 lg:p-10"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
            Sign in
          </p>
          <h2 className="mt-4 font-editorial text-5xl leading-none text-[#17120e]">
            Continue where you left off.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#5d534c]">
            Enter your credentials and you will land back on the page that asked for
            authentication.
          </p>

          <div className="mt-8">
            <LoginForm
              onSubmit={handleSubmit}
              isSubmitting={authLoading}
              submitError={submitError}
            />
          </div>
        </MotionSection>
      </div>
    </PageShell>
  )
}

export default Login
