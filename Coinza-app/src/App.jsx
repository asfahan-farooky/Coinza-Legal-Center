import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsPage } from './pages/TermsPage'

function PageTitleManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'COINZA — Play Games. Complete Tasks. Earn Rewards.'
    }
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageTitleManager />
      <div className="relative flex min-h-screen flex-col">
        {/* Ambient liquid-glass refraction orbs */}
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="coinza-orb absolute -left-24 top-16 h-80 w-80 rounded-full bg-emerald-300/25 blur-[90px]" />
          <div
            className="coinza-orb absolute -right-20 top-32 h-96 w-96 rounded-full bg-[#D4AF37]/20 blur-[100px]"
            style={{ animationDelay: '-5s' }}
          />
          <div
            className="coinza-orb absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[#0D5C46]/15 blur-[100px]"
            style={{ animationDelay: '-9s' }}
          />
        </div>

        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
