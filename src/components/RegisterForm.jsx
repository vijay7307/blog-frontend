import { useState } from 'react'
import { Link } from 'react-router-dom'

function RegisterForm({ onSubmit, isSubmitting, submitError }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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

    if (!formState.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!formState.email.trim()) {
      nextErrors.email = 'Email is required.'
    }

    if (!formState.password.trim()) {
      nextErrors.password = 'Password is required.'
    } else if (formState.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    if (!formState.confirmPassword.trim()) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (formState.password !== formState.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    await onSubmit({
      name: formState.name.trim(),
      username: formState.name.trim(),
      email: formState.email.trim(),
      password: formState.password,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="input-shell">
        <label htmlFor="register-name" className="text-sm font-medium text-[#3f3630]">
          Full name
        </label>
        <input
          id="register-name"
          name="name"
          type="text"
          autoComplete="name"
          className="input-field"
          placeholder="Ava Sinclair"
          value={formState.name}
          onChange={handleChange}
        />
        {errors.name ? <p className="text-sm text-[#8f3d28]">{errors.name}</p> : null}
      </div>

      <div className="input-shell">
        <label htmlFor="register-email" className="text-sm font-medium text-[#3f3630]">
          Email address
        </label>
        <input
          id="register-email"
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="input-shell">
          <label
            htmlFor="register-password"
            className="text-sm font-medium text-[#3f3630]"
          >
            Password
          </label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            className="input-field"
            placeholder="Create a password"
            value={formState.password}
            onChange={handleChange}
          />
          {errors.password ? (
            <p className="text-sm text-[#8f3d28]">{errors.password}</p>
          ) : null}
        </div>

        <div className="input-shell">
          <label
            htmlFor="register-confirm-password"
            className="text-sm font-medium text-[#3f3630]"
          >
            Confirm password
          </label>
          <input
            id="register-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            className="input-field"
            placeholder="Confirm your password"
            value={formState.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword ? (
            <p className="text-sm text-[#8f3d28]">{errors.confirmPassword}</p>
          ) : null}
        </div>
      </div>

      {submitError ? (
        <div className="rounded-3xl border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-4 py-3 text-sm text-[#8f3d28]">
          {submitError}
        </div>
      ) : null}

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>

      <p className="text-sm text-[#6b6058]">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[#c25a3c]">
          Sign in
        </Link>
      </p>
    </form>
  )
}

export default RegisterForm
