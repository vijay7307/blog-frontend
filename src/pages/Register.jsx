import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import PageShell from '@/components/PageShell'
import RegisterForm from '@/components/RegisterForm'
import { useAuth } from '@/context/AuthContext'

function Register() {
  const MotionSection = motion.section
  const MotionDiv = motion.div
  const navigate = useNavigate()
  const { register, authLoading } = useAuth()
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (values) => {
    setSubmitError('')

    try {
      await register(values)
      toast.success('Your account is ready.')
      navigate('/dashboard', { replace: true })
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        'Unable to create your account right now.',
      )
      setSubmitError(message)
      toast.error(message)
    }
  }

  return (
    <PageShell className="mx-auto max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
        <MotionSection
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="glass-panel p-6 sm:p-8 lg:p-10"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
            Join the platform
          </p>
          <h1 className="mt-4 font-editorial text-5xl leading-none text-[#17120e]">
            Create an account and start publishing.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#5d534c]">
            Registration flows straight into a usable session, so authors can move
            from sign-up to publishing without friction.
          </p>

          <div className="mt-8">
            <RegisterForm
              onSubmit={handleSubmit}
              isSubmitting={authLoading}
              submitError={submitError}
            />
          </div>
        </MotionSection>

        <MotionSection
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="relative overflow-hidden rounded-[36px] bg-[#efe4d3] p-8 shadow-[0_32px_80px_rgba(23,18,14,0.12)] sm:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,163,72,0.24),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(67,84,71,0.16),transparent_34%)]" />
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[#8b7b70]">
              Editorial benefits
            </p>
            <h2 className="mt-6 font-editorial text-[clamp(3rem,6vw,5.2rem)] leading-[0.92] text-[#17120e] text-balance">
              A polished writer flow from first login to published post.
            </h2>

            <div className="mt-10 space-y-4">
              {[
                'Responsive pages with animation that supports the content instead of distracting from it.',
                'Reusable create and edit form architecture backed by a shared post context.',
                'Dashboards and single-post screens that respect post ownership.',
              ].map((item, index) => (
                <MotionDiv
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.14 + index * 0.08 }}
                  className="rounded-[28px] border border-black/10 bg-white/70 p-5 text-sm leading-7 text-[#4f463f]"
                >
                  {item}
                </MotionDiv>
              ))}
            </div>
          </div>
        </MotionSection>
      </div>
    </PageShell>
  )
}

export default Register
