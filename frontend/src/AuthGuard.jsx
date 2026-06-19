import { useState } from 'react'
import AuthModal from './AuthModal.jsx'

const AuthGuard = ({ children, isAuthenticated, onRequireAuth, onRequireSignUp }) => {
  const [authModalOpen, setAuthModalOpen] = useState(false)

  const handlePageClickCapture = (e) => {
    if (isAuthenticated) return
    const protectedEl = e.target.closest('[data-require-auth]')
    if (!protectedEl) return

    e.stopPropagation()
    setAuthModalOpen(true)
  }

  return (
    <>
      <div onClickCapture={handlePageClickCapture}>{children}</div>
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSignIn={() => { setAuthModalOpen(false); onRequireAuth() }}
        onSignUp={() => { setAuthModalOpen(false); onRequireSignUp() }}
      />
    </>
  )
}

export default AuthGuard
