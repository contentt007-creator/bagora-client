import { createContext, useContext, useState, useCallback } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = useCallback((product, qty = 1, color = '') => {
    setItems((prev) => {
      const key = `${product._id}-${color}`
      const existing = prev.find((i) => `${i._id}-${i.color}` === key)
      if (existing) {
        return prev.map((i) =>
          `${i._id}-${i.color}` === key ? { ...i, qty: i.qty + qty } : i
        )
      }
      return [...prev, { ...product, qty, color }]
    })
    toast.success('Added to cart! 🛍')
    setIsOpen(true)
  }, [])

  const removeFromCart = useCallback((productId, color = '') => {
    setItems((prev) => prev.filter((i) => !(i._id === productId && i.color === color)))
    toast.info('Removed from cart')
  }, [])

  const updateQty = useCallback((productId, color, qty) => {
    if (qty < 1) return
    setItems((prev) =>
      prev.map((i) => (i._id === productId && i.color === color ? { ...i, qty } : i))
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const totalItems = items.reduce((s, i) => s + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + (i.discountPrice || i.price) * i.qty, 0)

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQty, clearCart, totalItems, subtotal, isOpen, setIsOpen }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
