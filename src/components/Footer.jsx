import { Instagram, Facebook, ArrowUpRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import Newsletter from './Newsletter'

export default function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div className="footer-brand"><Link className="brand footer-logo" to="/"><span className="brand-mark"><BookOpen size={21} /></span><span>Freshers Guru<small>KNOWLEDGE &amp; CAREER GROWTH</small></span></Link><p>Your Gateway to Knowledge and Career Growth. Thoughtfully chosen e-books for wherever life takes you.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook size={17} /></a></div></div>
      <div className="footer-column"><h4>Explore</h4><Link to="/explore">All books</Link><Link to="/explore?sort=popular">Bestsellers</Link><Link to="/explore?sort=newest">New arrivals</Link><Link to="/about">Our story</Link></div>
      <div className="footer-column"><h4>Find your shelf</h4><Link to="/explore?category=Fiction">Fiction</Link><Link to="/explore?category=Self%20Development">Personal growth</Link><Link to="/explore?category=Science">Science & ideas</Link><Link to="/explore?category=Mystery%20%26%20Thriller">Mystery</Link></div>
      <div className="footer-column footer-help"><h4>A little note</h4><p>Reading is better when shared. Get thoughtful picks and first dibs on new arrivals.</p><Newsletter compact /></div>
    </div><div className="footer-bottom"><span>© 2025 Freshers Guru. Made for the love of a good story.</span><span>Made with curiosity <ArrowUpRight size={13} /></span></div>
  </footer>
}
