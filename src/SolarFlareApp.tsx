import { useState, useCallback, lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import LoginPage          from './pages/LoginPage'
import SignupPage         from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import AccountPage from './pages/AccountPage'
// HIDDEN FOR NOW — uncomment these (and the routes below) to bring the pages back
// import MembershipVerifyPage from './pages/MembershipVerifyPage'
// import FlameSocietyDashboard from './pages/FlameSocietyDashboard'
import ScrollToTopOnNavigate from './components/ScrollToTopOnNavigate'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import ScrollToTop from './components/ScrollToTop'
import SplashScreen from './components/SplashScreen'
import PageLoader from './components/PageLoader'
import PageTransition from './components/PageTransition'
import PageEffects from './components/PageEffects'
import CursorTrail from './components/CursorTrail'
import FlareMode from './components/FlareMode'

// Lazy loaded pages — each becomes its own chunk
const HomePage          = lazy(() => import('./pages/HomePage'))
const TeamsPage         = lazy(() => import('./pages/TeamsPage'))
const TeamDetailPage    = lazy(() => import('./pages/TeamDetailPage'))
const PlayerProfilePage = lazy(() => import('./pages/PlayerProfilePage'))
const NewsPage          = lazy(() => import('./pages/NewsPage'))
const NewsArticlePage   = lazy(() => import('./pages/NewsArticlePage'))
const PartnersPage      = lazy(() => import('./pages/PartnersPage'))
const ShopPage          = lazy(() => import('./pages/ShopPage'))
const CreatorsPage      = lazy(() => import('./pages/CreatorsPage'))
const CreatorProfilePage = lazy(() => import('./pages/CreatorProfilePage'))
// const CareersPage       = lazy(() => import('./pages/CareersPage'))
const ContactPage       = lazy(() => import('./pages/ContactPage'))
// const FlameSocietyPage  = lazy(() => import('./pages/FlameSocietyPage'))
const TrophyRoomPage     = lazy(() => import('./pages/TrophyRoomPage'))
const FlameSocietyComingSoon = lazy(() => import('./pages/FlameSocietyComingSoon'))
const AboutPage         = lazy(() => import('./pages/AboutPage'))
const GalleryPage       = lazy(() => import('./pages/GalleryPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsPage         = lazy(() => import('./pages/TermsPage'))
const CookiePolicyPage  = lazy(() => import('./pages/CookiePolicyPage'))
const AccessibilityPage = lazy(() => import('./pages/AccessibilityPage'))
// const MatchTrackerPage  = lazy(() => import('./pages/MatchTrackerPage'))
const NotFoundPage      = lazy(() => import('./pages/NotFoundPage'))

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/"                element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/login"           element={<PageTransition><LoginPage /></PageTransition>} />
        <Route path="/signup"          element={<PageTransition><SignupPage /></PageTransition>} />
        <Route path="/forgot-password" element={<PageTransition><ForgotPasswordPage /></PageTransition>} />
        <Route path="/teams"           element={<PageTransition><TeamsPage /></PageTransition>} />
        <Route path="/teams/:id"       element={<PageTransition><TeamDetailPage /></PageTransition>} />
        <Route path="/roster/:id"      element={<PageTransition><PlayerProfilePage /></PageTransition>} />
        <Route path="/news"            element={<PageTransition><NewsPage /></PageTransition>} />
        <Route path="/news/:id"        element={<PageTransition><NewsArticlePage /></PageTransition>} />
        <Route path="/partners"        element={<PageTransition><PartnersPage /></PageTransition>} />
        <Route path="/shop"            element={<PageTransition><ShopPage /></PageTransition>} />
        <Route path="/contact"         element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/creators"        element={<PageTransition><CreatorsPage /></PageTransition>} />
        <Route path="/creators/:id"    element={<PageTransition><CreatorProfilePage /></PageTransition>} />
        <Route path="/account"         element={<PageTransition><AccountPage /></PageTransition>} />
        <Route path="/trophy-room"     element={<PageTransition><TrophyRoomPage /></PageTransition>} />
        <Route path="/flame-society"   element={<PageTransition><FlameSocietyComingSoon /></PageTransition>} />
        <Route path="/about"           element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/gallery"         element={<PageTransition><GalleryPage /></PageTransition>} />
        <Route path="/privacy"         element={<PageTransition><PrivacyPolicyPage /></PageTransition>} />
        <Route path="/terms"           element={<PageTransition><TermsPage /></PageTransition>} />
        <Route path="/cookies"         element={<PageTransition><CookiePolicyPage /></PageTransition>} />
        <Route path="/accessibility"   element={<PageTransition><AccessibilityPage /></PageTransition>} />

        {/* HIDDEN FOR NOW — uncomment to bring back
        <Route path="/careers"                 element={<PageTransition><CareersPage /></PageTransition>} />
        <Route path="/flame-society"           element={<PageTransition><FlameSocietyPage /></PageTransition>} />
        <Route path="/membership/verify"       element={<PageTransition><MembershipVerifyPage /></PageTransition>} />
        <Route path="/flame-society/dashboard" element={<PageTransition><FlameSocietyDashboard /></PageTransition>} />
        <Route path="/matches"                 element={<PageTransition><MatchTrackerPage /></PageTransition>} />
        */}

        <Route path="*"                element={<PageTransition><NotFoundPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  const [splashDone, setSplashDone] = useState(
    () => sessionStorage.getItem('sf_splash') === 'done'
  )

  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem('sf_splash', 'done')
    setSplashDone(true)
  }, [])

  return (
    <>
      {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}

      <div
        className="bg-sf-darker text-sf-text font-body min-h-screen"
        style={{
          opacity:    splashDone ? 1 : 0,
          transition: splashDone ? 'opacity 0.4s ease' : 'none',
        }}
      >
        <PageEffects />
        <CursorTrail />
        <FlareMode />
        <Navbar />
        <ScrollToTopOnNavigate />
        <Suspense fallback={<PageLoader />}>
          <AnimatedRoutes />
        </Suspense>
        <CookieBanner />
        <ScrollToTop />
        <Footer />
      </div>
    </>
  )
} 