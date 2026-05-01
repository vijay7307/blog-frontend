import { motion } from 'framer-motion'
import { Link, Outlet } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import { useAuth } from '@/context/AuthContext'

function MainLayout() {
  const MotionDiv = motion.div
  const { isAuthenticated } = useAuth()

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <MotionDiv
          className="absolute left-[-7rem] top-[4.5rem] h-72 w-72 rounded-full bg-[#d7a348]/18 blur-3xl"
          animate={{
            x: [0, 32, -12, 0],
            y: [0, 28, -8, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{ duration: 16, ease: 'easeInOut', repeat: Infinity }}
        />
        <MotionDiv
          className="absolute right-[-8rem] top-32 h-[21rem] w-[21rem] rounded-full bg-[#435447]/16 blur-3xl"
          animate={{
            x: [0, -30, 18, 0],
            y: [0, -26, 14, 0],
            scale: [1, 0.94, 1.08, 1],
          }}
          transition={{ duration: 18, ease: 'easeInOut', repeat: Infinity }}
        />
        <MotionDiv
          className="absolute bottom-[-9rem] left-[22%] h-80 w-80 rounded-full bg-[#c25a3c]/10 blur-3xl"
          animate={{
            x: [0, 18, -26, 0],
            y: [0, -24, 20, 0],
            scale: [1, 1.12, 0.9, 1],
          }}
          transition={{ duration: 20, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>

      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#17120e]">Inkspire editorial frontend</p>
            <p className="mt-1 text-sm text-[#6d6259]">
              Built for fluid publishing, protected author workflows, and a stronger
              reading experience.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/" className="btn-secondary px-4 py-2 text-sm">
              Explore posts
            </Link>
            <Link
              to={isAuthenticated ? '/dashboard' : '/register'}
              className="btn-primary px-4 py-2 text-sm"
            >
              {isAuthenticated ? 'Open dashboard' : 'Start writing'}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
