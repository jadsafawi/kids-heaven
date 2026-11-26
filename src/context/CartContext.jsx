import { createContext, useContext, useEffect, useState } from 'react'
import { getToy } from '../data/toys'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kh-cart')) || []
    } catch {
      return []
    }
  })
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem('kh-cart', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const addToCart = (id, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id)
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { id, qty }]
    })
    const toy = getToy(id)
    setToast(`${toy?.name} added to your cart`)
  }

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id)
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)))
  }

  const removeFromCart = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  const clearCart = () => setItems([])

  const detailed = items
    .map((i) => ({ ...getToy(i.id), qty: i.qty }))
    .filter((i) => i.name)

  const count = detailed.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = detailed.reduce((sum, i) => sum + i.qty * i.price, 0)

  return (
    <CartContext.Provider
      value={{ items: detailed, count, subtotal, addToCart, updateQty, removeFromCart, clearCart }}
    >
      {children}
      {toast && (
        <div className="pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full w-max max-w-[90vw] bg-berry px-6 py-3 text-sm font-bold text-white shadow-xl ring-4 ring-white">
          🎉 {toast}
        </div>
      )}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
