import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Systems from './pages/Systems'
import Intelligence from './pages/Intelligence'
import Operations from './pages/Operations'
import About from './pages/About'
import Contact from './pages/Contact'

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  enter:   { opacity: 1, y: 0,  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.25, ease: 'easeIn' as const } },
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen bg-black text-chalk">
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"             element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/systems"      element={<PageWrapper><Systems /></PageWrapper>} />
            <Route path="/intelligence" element={<PageWrapper><Intelligence /></PageWrapper>} />
            <Route path="/operations"   element={<PageWrapper><Operations /></PageWrapper>} />
            <Route path="/about"        element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/contact"      element={<PageWrapper><Contact /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}
