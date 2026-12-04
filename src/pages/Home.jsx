import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BookMarked, BookOpen, ChevronLeft, ChevronRight, Clock3, PackageCheck, Quote, Sparkles, Star, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { books, categories, imageUrl } from '../data/books'
import BookCard from '../components/BookCard'
import CategoryCard from '../components/CategoryCard'
import Newsletter from '../components/Newsletter'

const quotes = [
  { name: 'Ananya Mehta', city: 'Pune', text: 'It feels like the books find you here. My last parcel arrived wrapped so beautifully I almost didn’t want to open it.' },
  { name: 'Rohan Shah', city: 'Mumbai', text: 'Finally, a bookstore that gets my taste. Their recommendations have sent me down the loveliest rabbit holes.' },
  { name: 'Mira Kapoor', city: 'Bengaluru', text: 'A little ritual now: tea, a new Freshers Guru parcel, and absolutely nowhere else to be.' },
]

export default function Home() {
  const carousel = useRef(null)
  const [activeQuote, setActiveQuote] = useState(0)
  const scrollCarousel = direction => carousel.current?.scrollBy({ left: direction * 310, behavior: 'smooth' })
  return <>
    <section className="hero">
      <div className="hero-texture" />
      <div className="hero-content">
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .65 }}>
          <span className="eyebrow"><i /> Your Gateway to Knowledge and Career Growth.</span>
          <h1>Every book opens<br />a <em>new world.</em></h1>
          <p>Stories that stir something in you. Ideas that shift your perspective. Your next favourite is waiting.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/explore">Explore the collection <ArrowRight size={16} /></Link><Link className="text-link" to="/explore?sort=popular">Discover bestsellers <ArrowUpRight size={16} /></Link></div>
          <div className="hero-note"><span className="note-mark"><Sparkles size={16} /></span><span>Thoughtfully picked, always.<small>Curated reads for every mind</small></span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .12 }}>
          <div className="hero-circle circle-one" /><div className="hero-circle circle-two" />
          <img className="hero-photo" src={imageUrl('photo-1507842217343-583bb7270b66', 1200)} alt="A warm, sunlit independent bookstore filled with books" />
          <div className="hero-photo-shade" />
          <div className="floating-note"><BookOpen size={15} /><span>Find a little wonder<small>On every shelf</small></span></div>
          <div className="hero-book hero-book-one"><img src={books[0].cover} alt="The Midnight Library book cover" /></div>
          <div className="hero-book hero-book-two"><img src={books[6].cover} alt="Project Hail Mary book cover" /></div>
          <div className="hero-caption">A good book makes<br />the world a little bigger.</div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#discover"><span>TAKE A LOOK AROUND</span><ArrowDown size={14} /></a>
      <span className="hero-index">01 — 04</span>
    </section>

    <section className="section-wrap intro-strip" id="discover"><div className="intro-label"><span className="section-kicker">A GOOD PLACE TO BEGIN</span><span>01 / 04</span></div><h2>For the books you<br className="desktop-break" /> haven’t met <em>yet.</em></h2><p>We believe the right book, at the right moment, can change everything. So we make finding yours a little easier.</p><Link className="underlined-link" to="/about">A little about us <ArrowRight size={15} /></Link></section>

    <section className="section-wrap category-section">
      <div className="section-heading"><div><span className="section-kicker">WANDER BY MOOD</span><h2>Find your <em>kind</em> of story.</h2></div><Link className="underlined-link" to="/explore">All shelves <ArrowRight size={15} /></Link></div>
      <div className="category-grid">{categories.map((category, index) => <CategoryCard key={category.name} category={category} index={index} />)}</div>
    </section>

    <section className="bestseller-section">
      <div className="section-wrap">
        <div className="section-heading"><div><span className="section-kicker">THE ONES PEOPLE CAN’T PUT DOWN</span><h2>Much <em>loved.</em></h2></div><Link className="underlined-link" to="/explore?sort=popular">See all bestsellers <ArrowRight size={15} /></Link></div>
        <div className="book-grid">{books.slice(0, 8).map((book, index) => <BookCard key={book.id} book={book} index={index} />)}</div>
      </div>
    </section>

    <section className="new-section section-wrap">
      <div className="section-heading"><div><span className="section-kicker">FRESH OFF THE PRESS</span><h2>Just <em>arrived.</em></h2></div><div className="carousel-controls"><button onClick={() => scrollCarousel(-1)} aria-label="Previous books"><ChevronLeft size={18} /></button><button onClick={() => scrollCarousel(1)} aria-label="Next books"><ChevronRight size={18} /></button></div></div>
      <div className="new-carousel" ref={carousel}>{books.slice(10, 18).map((book, index) => <div className="carousel-book" key={book.id}><Link to={`/book/${book.id}`} className="carousel-cover" style={{ backgroundColor: book.color }}><img src={book.cover} alt={book.title} loading="lazy" /><span>JUST ARRIVED</span></Link><div><span className="book-category">{book.category}</span><Link className="book-title" to={`/book/${book.id}`}>{book.title}</Link><p className="book-author">{book.author}</p><strong className="book-price">₹{book.price}</strong></div></div>)}</div>
      <Link className="new-bottom-link" to="/explore?sort=newest">See what’s new <ArrowRight size={15} /></Link>
    </section>

    <section className="promo-section" style={{ backgroundImage: `linear-gradient(90deg, rgba(20,46,39,.91), rgba(20,46,39,.52)), url(${imageUrl('photo-1512820790803-83ca734da794', 1800)})` }}>
      <div className="promo-inner"><span className="section-kicker light-kicker">A LITTLE SOMETHING TO SHARE</span><h2>Stories worth sharing.<br /><em>Knowledge worth keeping.</em></h2><p>For the friend who loves a plot twist. For the one who asks the big questions. Or just because.</p><Link className="button button-light" to="/explore">Find their next favourite <ArrowRight size={16} /></Link></div><span className="promo-side-note">A thoughtful gift, every time.</span>
    </section>

    <section className="section-wrap values-section"><div className="section-heading"><div><span className="section-kicker">THE LITTLE THINGS MATTER</span><h2>Good books. <em>Good people.</em></h2></div></div><div className="values-grid">
      {[[BookMarked, 'Chosen with care', 'Every title earns its place on our shelves. No endless scroll, just good things worth your time.'], [Truck, 'A little joy, delivered', 'Carefully packed and on its way to your door. Free delivery on orders over ₹999.'], [Sparkles, 'Good reads, fair prices', 'A great story should be within reach. Discover thoughtful offers on books you’ll love.'], [BookOpen, 'A shelf for everyone', 'From page-turners to big ideas, there’s always a story waiting to feel like yours.']].map(([Icon, title, copy]) => <motion.div className="value-card" key={title} whileHover={{ y: -4 }}><span className="value-icon"><Icon size={20} strokeWidth={1.5} /></span><h3>{title}</h3><p>{copy}</p></motion.div>)}
    </div></section>

    <section className="testimonial-section"><div className="testimonial-inner"><span className="section-kicker">KIND WORDS, TURNED PAGES</span><Quote className="quote-icon" size={27} strokeWidth={1.3} /><motion.div key={activeQuote} className="quote-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><div className="quote-stars">{Array.from({ length: 5 }, (_, i) => <Star size={14} key={i} fill="currentColor" />)}</div><blockquote>“{quotes[activeQuote].text}”</blockquote><div className="quote-person"><span>{quotes[activeQuote].name.split(' ').map(part => part[0]).join('')}</span><div><b>{quotes[activeQuote].name}</b><small>{quotes[activeQuote].city}, India</small></div></div></motion.div><div className="quote-controls"><button onClick={() => setActiveQuote((activeQuote + quotes.length - 1) % quotes.length)} aria-label="Previous review"><ChevronLeft size={18} /></button><span>0{activeQuote + 1} <i>/</i> 0{quotes.length}</span><button onClick={() => setActiveQuote((activeQuote + 1) % quotes.length)} aria-label="Next review"><ChevronRight size={18} /></button></div></div></section>

    <section className="newsletter-section"><div className="newsletter-inner"><div><span className="section-kicker">A LETTER FROM OUR SHELVES</span><h2>Stay inspired.<br /><em>Stay curious.</em></h2><p>New arrivals, lovely reads, and the occasional note just for book people.</p></div><div className="newsletter-box"><span className="newsletter-index">A GOOD THING, EVERY NOW AND THEN</span><Newsletter /><small>No noise. Just notes worth opening. Unsubscribe whenever.</small></div></div></section>
  </>
}
