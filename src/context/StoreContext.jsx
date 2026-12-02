import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { books } from '../data/books'

const StoreContext = createContext(null)
const readStorage = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('reading-room-cart'))
  const [wishlist, setWishlist] = useState(() => readStorage('reading-room-wishlist'))
  const [toast, setToast] = useState('')

  useEffect(() => localStorage.setItem('reading-room-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('reading-room-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const addToCart = (book, quantity = 1) => {
    setCart(current => {
      const found = current.find(item => item.id === book.id)
      return found
        ? current.map(item => item.id === book.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...book, quantity }]
    })
    setToast(`${book.title} added to your bag`)
  }
  const setQuantity = (id, quantity) => setCart(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id))
  const toggleWishlist = book => {
    const exists = wishlist.some(item => item.id === book.id)
    setWishlist(current => exists ? current.filter(item => item.id !== book.id) : [...current, book])
    setToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist')
  }
  const removeFromWishlist = id => setWishlist(current => current.filter(item => item.id !== id))
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const value = useMemo(() => ({ cart, wishlist, toast, cartCount, addToCart, setQuantity, removeFromCart, toggleWishlist, removeFromWishlist, books }), [cart, wishlist, toast, cartCount])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
