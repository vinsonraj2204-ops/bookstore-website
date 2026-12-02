import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Minus, Plus, Star, Truck } from 'lucide-react'
import { books } from '../data/books'
import { useStore } from '../context/StoreContext'
import BookCard from '../components/BookCard'

export default function BookDetails() {
  const { id } = useParams()
  const book = books.find(item => item.id === id)
  const { addToCart, wishlist, toggleWishlist } = useStore()
  const [quantity, setQuantity] = useState(1)
  if (!book) return <div className="empty-state detail-not-found"><h2>That story has wandered off.</h2><Link className="button button-dark" to="/explore">Back to the shelves</Link></div>
  const saved = wishlist.some(item => item.id === book.id)
  const related = books.filter(item => item.id !== book.id && item.category === book.category).slice(0, 4)
  return <div className="detail-page"><div className="breadcrumb"><Link to="/explore"><ArrowLeft size={14} /> Back to the shelves</Link><span>/</span><span>{book.category}</span></div>
    <div className="detail-main"><div className="detail-cover" style={{ backgroundColor: book.color }}><img src={book.cover} alt={`Cover of ${book.title}`} /><span>THE READING ROOM EDITION</span></div>
      <div className="detail-copy"><span className="section-kicker">{book.category} · A READER FAVOURITE</span><h1>{book.title}</h1><p className="detail-author">by <span>{book.author}</span></p><div className="detail-rating"><span><Star size={15} fill="currentColor" /> {book.rating}</span><u>{book.reviews} reader reviews</u></div><p className="detail-description">{book.description}</p><div className="detail-specs"><span>Format <b>Paperback</b></span><span>Language <b>English</b></span><span>Pages <b>{240 + (book.reviews % 200)} pages</b></span><span>ISBN <b>{book.isbn}</b></span></div>
        <div className="detail-price"><b>₹{book.price}</b><del>₹{book.originalPrice}</del><span>Save {Math.round((1 - book.price / book.originalPrice) * 100)}%</span></div>
        <div className="detail-actions"><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={15} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={15} /></button></div><button className="button button-dark detail-add" onClick={() => addToCart(book, quantity)}>Add to bag — ₹{book.price * quantity}</button><button className={`detail-heart ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(book)} aria-label="Toggle wishlist"><Heart size={19} fill={saved ? 'currentColor' : 'none'} /></button></div>
        <p className="delivery-note"><Truck size={16} /> A little treat: free shipping on orders over ₹999</p>
      </div>
    </div>
    {related.length > 0 && <section className="related-section"><div className="section-heading"><div><span className="section-kicker">IF THIS SPOKE TO YOU</span><h2>More from this <em>shelf.</em></h2></div></div><div className="book-grid">{related.map((item, index) => <BookCard key={item.id} book={item} index={index} />)}</div></section>}
  </div>
}
