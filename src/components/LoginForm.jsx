import { useState } from 'react'
import { Link } from 'react-router-dom'

function LoginForm({ onSubmit, isSubmitting, submitError }) {
  const [formState, setFormState] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!formState.email.trim()) {
      nextErrors.email = 'Email is required.'
    }

    if (!formState.password.trim()) {
      nextErrors.password = 'Password is required.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    await onSubmit({
      email: formState.email.trim(),
      identifier: formState.email.trim(),
      password: formState.password,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="input-shell">
        <label htmlFor="login-email" className="text-sm font-medium text-[#3f3630]">
          Email address
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          className="input-field"
          placeholder="writer@inkspire.com"
          value={formState.email}
          onChange={handleChange}
        />
        {errors.email ? <p className="text-sm text-[#8f3d28]">{errors.email}</p> : null}
      </div>

      <div className="input-shell">
        <label
          htmlFor="login-password"
          className="text-sm font-medium text-[#3f3630]"
        >
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="input-field"
          placeholder="Enter your password"
          value={formState.password}
          onChange={handleChange}
        />
        {errors.password ? (
          <p className="text-sm text-[#8f3d28]">{errors.password}</p>
        ) : null}
      </div>

      {submitError ? (
        <div className="rounded-3xl border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-4 py-3 text-sm text-[#8f3d28]">
          {submitError}
        </div>
      ) : null}

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>

      <p className="text-sm text-[#6b6058]">
        Need an account?{' '}
        <Link to="/register" className="font-semibold text-[#c25a3c]">
          Create one
        </Link>
      </p>
    </form>
  )
}

export default LoginForm
