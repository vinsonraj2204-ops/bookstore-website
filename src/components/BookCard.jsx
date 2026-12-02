import { motion } from 'framer-motion'
import { ArrowUpRight, Heart, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { useState } from 'react'

export default function BookCard({ book, index = 0 }) {
  const { addToCart, wishlist, toggleWishlist } = useStore()
  const saved = wishlist.some(item => item.id === book.id)
  const [broken, setBroken] = useState(false)
  return (
    <motion.article className="book-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: .45, delay: (index % 4) * .07 }} whileHover={{ y: -7 }}>
      <div className="book-cover-wrap">
        <Link to={`/book/${book.id}`} className="book-cover" style={{ backgroundColor: book.color }} aria-label={`View ${book.title}`}>
          {!broken && <img src={book.cover} alt={`Cover of ${book.title}`} loading="lazy" onError={() => setBroken(true)} />}
          {broken && <span className="cover-fallback"><small>THE READING ROOM EDITION</small><strong>{book.title}</strong><i>{book.author}</i></span>}
          <span className="cover-shadow" />
        </Link>
        {book.tag && <span className={`book-tag ${book.tag === 'New arrival' ? 'tag-new' : ''}`}>{book.tag}</span>}
        <motion.button className={`heart-button ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(book)} whileTap={{ scale: .78 }} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></motion.button>
        <button className="quick-add" onClick={() => addToCart(book)}><ShoppingBag size={15} /> Add to bag</button>
      </div>
      <div className="book-info">
        <div className="book-category">{book.category}</div>
        <Link to={`/book/${book.id}`} className="book-title">{book.title}</Link>
        <p className="book-author">{book.author}</p>
        <div className="book-meta"><span><Star size={13} fill="currentColor" /> {book.rating}</span><small>({book.reviews} reviews)</small><b className="book-price">₹{book.price}</b>{book.originalPrice > book.price && <del>₹{book.originalPrice}</del>}</div>
      </div>
      <Link to={`/book/${book.id}`} className="card-details-link" aria-label={`Details for ${book.title}`}><ArrowUpRight size={16} /></Link>
    </motion.article>
  )
}
