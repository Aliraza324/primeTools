import { Suspense } from 'react'
import { MotionConfig } from 'motion/react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'

const Layout = () => (
  <MotionConfig reducedMotion="user">
    <a
      href="#main"
      className="sr-only z-50 rounded-md bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
    <Header />
    <main id="main" tabIndex={-1} className="min-h-[50vh] overflow-x-clip outline-none">
      <Suspense fallback={<div className="h-screen" />}>
        <Outlet />
      </Suspense>
    </main>
    <Footer />
    <ScrollRestoration />
  </MotionConfig>
)

export default Layout
