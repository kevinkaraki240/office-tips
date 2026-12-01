import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import TipPage from './pages/TipPage'
import ShortcutsPage from './pages/ShortcutsPage'
import FormulasPage from './pages/FormulasPage'
import NotFound from './pages/NotFound'

// Sang trang khác thì cuộn về đầu trang
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/meo/:id" element={<TipPage />} />
        <Route path="/phim-tat" element={<ShortcutsPage />} />
        <Route path="/cong-thuc" element={<FormulasPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}