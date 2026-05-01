import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

const getLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
    isActive
      ? 'text-[#17120e] bg-white shadow-lg shadow-black/10'
      : 'text-[#4d443d] hover:bg-white/60 hover:text-[#17120e]'
  }`

function Navbar() {
  const MotionDiv = motion.div
  const { isAuthenticated, logout, user } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sharedLinks = [{ label: 'Home', to: '/' }]
  const authenticatedLinks = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Create Post', to: '/create' },
  ]
  const guestLinks = [
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
  ]

  const links = isAuthenticated
    ? [...sharedLinks, ...authenticatedLinks]
    : [...sharedLinks, ...guestLinks]

  const handleLogout = () => {
    setIsMenuOpen(false)
    logout()
    toast.success('You have been signed out.')
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#17120e] text-white shadow-lg shadow-black/10">
              <span className="font-editorial text-2xl italic">I</span>
            </div>
            <div>
              <p className="font-semibold text-[#17120e]">Inkspire</p>
              <p className="text-xs uppercase tracking-[0.26em] text-[#817369]">
                Story studio
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={getLinkClass}>
                {link.label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <div className="ml-2 flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-2 py-2">
                <span className="px-3 text-sm text-[#5d534c]">
                  {user?.name || 'Writer'}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-primary px-4 py-2 text-sm"
                >
                  Logout
                </button>
              </div>
            ) : null}
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white/70 text-[#17120e] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 rounded-full bg-current transition ${
                  isMenuOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`h-0.5 rounded-full bg-current transition ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-0.5 rounded-full bg-current transition ${
                  isMenuOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen ? (
            <MotionDiv
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="glass-panel mt-3 overflow-hidden px-4 py-4 lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#17120e] text-white'
                          : 'bg-white/55 text-[#4d443d]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                {isAuthenticated ? (
                  <>
                    <div className="rounded-2xl border border-black/10 bg-white/55 px-4 py-3 text-sm text-[#5d534c]">
                      Signed in as {user?.name || 'Writer'}
                    </div>
                    <button type="button" onClick={handleLogout} className="btn-primary">
                      Logout
                    </button>
                  </>
                ) : null}
              </div>
            </MotionDiv>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Navbar
