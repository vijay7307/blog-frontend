import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import ProtectedRoute from '@/components/ProtectedRoute'
import MainLayout from '@/layouts/MainLayout'
import CreatePost from '@/pages/CreatePost'
import Dashboard from '@/pages/Dashboard'
import EditPost from '@/pages/EditPost'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import SinglePost from '@/pages/SinglePost'

function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3200,
          style: {
            borderRadius: '22px',
            border: '1px solid rgba(23, 18, 14, 0.08)',
            background: 'rgba(255, 255, 255, 0.94)',
            color: '#17120e',
            boxShadow: '0 18px 48px rgba(23, 18, 14, 0.14)',
            backdropFilter: 'blur(14px)',
          },
          success: {
            iconTheme: { primary: '#c25a3c', secondary: '#ffffff' },
          },
          error: {
            iconTheme: { primary: '#8f3d28', secondary: '#ffffff' },
          },
        }}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="post/:id" element={<SinglePost />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route element={<ProtectedRoute />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="create" element={<CreatePost />} />
              <Route path="edit/:id" element={<EditPost />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default App
