import { ArrowRight, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import BookCard from '../components/BookCard'

export default function Wishlist() {
  const { wishlist } = useStore()
  return <div className="wishlist-page"><div className="page-title"><span className="section-kicker">A FEW TO COME BACK TO</span><h1>Your <em>saved shelf.</em></h1><p>Good taste. These reads are going nowhere.</p></div>{wishlist.length ? <div className="book-grid wishlist-grid">{wishlist.map((book, index) => <BookCard key={book.id} book={book} index={index} />)}</div> : <div className="empty-state"><span><Heart size={24} /></span><h2>Save a little for later.</h2><p>Tap the heart on any book that catches your eye.</p><Link className="button button-dark" to="/explore">See what speaks to you <ArrowRight size={16} /></Link></div>}</div>
}
