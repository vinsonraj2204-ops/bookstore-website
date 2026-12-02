import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ExploreBooks from './pages/ExploreBooks'
import BookDetails from './pages/BookDetails'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import About from './pages/About'
import { useStore } from './context/StoreContext'

export default function App() {
  const location = useLocation()
  const { toast } = useStore()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [location.pathname])
  return <><Navbar /><AnimatePresence mode="wait" initial={false}><motion.main key={location.pathname + location.search} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .28 }}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/explore" element={<ExploreBooks />} /><Route path="/book/:id" element={<BookDetails />} /><Route path="/cart" element={<Cart />} /><Route path="/wishlist" element={<Wishlist />} /><Route path="/about" element={<About />} /><Route path="*" element={<Home />} /></Routes></motion.main></AnimatePresence><Footer />
    <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><span><Check size={16} /></span>{toast}</motion.div>}</AnimatePresence>
  </>
}
