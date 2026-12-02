import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function Cart() {
  const { cart, setQuantity, removeFromCart } = useStore()
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const savings = cart.reduce((sum, item) => sum + (item.originalPrice - item.price) * item.quantity, 0)
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 79
  return <div className="cart-page"><div className="page-title"><span className="section-kicker">YOUR LITTLE PILE OF POSSIBILITY</span><h1>Your <em>bag.</em> <small>{cart.reduce((sum, item) => sum + item.quantity, 0)} books</small></h1></div>
    {cart.length ? <div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}><Link to={`/book/${item.id}`} className="cart-cover" style={{ backgroundColor: item.color }}><img src={item.cover} alt={item.title} /></Link><div className="cart-item-info"><span className="book-category">{item.category}</span><Link to={`/book/${item.id}`} className="book-title">{item.title}</Link><p className="book-author">{item.author}</p><button className="remove-item" onClick={() => removeFromCart(item.id)}><Trash2 size={14} /> Remove</button></div><div className="cart-item-end"><b>₹{item.price * item.quantity}</b><div className="quantity-control"><button onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={14} /></button><span>{item.quantity}</span><button onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={14} /></button></div></div></article>)}<Link className="underlined-link continue-link" to="/explore"><ArrowRight size={15} /> Find another good one</Link></div>
      <aside className="order-summary"><h2>A quick little summary</h2><div><span>Subtotal</span><b>₹{subtotal}</b></div><div><span>Bookshop savings</span><b className="saving-amount">− ₹{savings}</b></div><div><span>Delivery</span><b>{delivery === 0 ? 'On us' : `₹${delivery}`}</b></div>{delivery > 0 && <p className="shipping-hint">Add ₹{999 - subtotal} more for free delivery.</p>}<div className="summary-total"><span>Total</span><b>₹{subtotal + delivery}</b></div><button className="button button-dark checkout-button" onClick={() => window.alert('Thanks for playing along! Checkout is a demo and no payment will be taken.')}>Continue to checkout <ArrowRight size={16} /></button><p className="demo-checkout-note">A presentation demo — no payment will be taken.</p></aside>
    </div> : <div className="empty-state"><span><ShoppingBag size={25} /></span><h2>Your bag’s feeling a little light.</h2><p>Let’s find something worth staying in for.</p><Link className="button button-dark" to="/explore">Browse the shelves <ArrowRight size={16} /></Link></div>}
  </div>
}
