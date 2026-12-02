import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X, BookOpen } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

const links = [['Home', '/'], ['Explore Books', '/explore'], ['Categories', '/explore'], ['Best Sellers', '/explore?sort=popular'], ['About Us', '/about']]
export default function Navbar() {
  const { cartCount, wishlist } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const submitSearch = event => {
    event.preventDefault()
    navigate(`/explore?search=${encodeURIComponent(query)}`)
    setSearchOpen(false); setMenuOpen(false)
  }
  return <>
    <div className="announcement">A little something for your next chapter <span>·</span> Free shipping on orders above ₹999</div>
    <header className="site-header">
      <div className="nav-inner">
        <button className="mobile-menu icon-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
        <Link className="brand" to="/"><span className="brand-mark"><BookOpen size={22} strokeWidth={1.5} /></span><span>the reading room<small>BOOKS FOR CURIOUS MINDS</small></span></Link>
        <nav className="desktop-nav">{links.map(([label, path]) => <NavLink key={label} to={path} end={path === '/'}>{label}</NavLink>)}</nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setSearchOpen(value => !value)} aria-label="Search"><Search size={19} /></button>
          <Link className="icon-button nav-count" to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`}><Heart size={19} /><span>{wishlist.length}</span></Link>
          <Link className="icon-button nav-count bag-count" to="/cart" aria-label={`Shopping bag, ${cartCount} items`}><ShoppingBag size={19} /><span>{cartCount}</span></Link>
        </div>
      </div>
      <AnimatePresence>{searchOpen && <motion.form className="search-popover" onSubmit={submitSearch} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><Search size={17} /><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search books, authors, stories..." /><button type="submit">Search</button></motion.form>}</AnimatePresence>
    </header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)}>
      <motion.div className="mobile-drawer" initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }} onClick={event => event.stopPropagation()}>
        <div className="drawer-heading"><Link className="brand" to="/" onClick={() => setMenuOpen(false)}><BookOpen size={22} /> the reading room</Link><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20} /></button></div>
        {links.map(([label, path]) => <Link key={label} to={path} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        <form className="drawer-search" onSubmit={submitSearch}><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find your next read" /><button aria-label="Search"><Search size={18} /></button></form>
        <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist <span>{wishlist.length}</span></Link><Link to="/cart" onClick={() => setMenuOpen(false)}>Your bag <span>{cartCount}</span></Link>
      </motion.div>
    </motion.div>}</AnimatePresence>
  </>
}
