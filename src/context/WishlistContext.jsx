import { createContext, useContext, useState, useCallback } from 'react'
import { toast } from 'react-toastify'
import api from '../utils/api'
import { useAuth } from './AuthContext'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const { user } = useAuth()
  const [wishlistIds, setWishlistIds] = useState([])

  const toggle = useCallback(
    async (productId) => {
      if (!user) {
        toast.warning('Please login to add to wishlist ⚠️')
        return
      }
      try {
        const { data } = await api.post(`/users/wishlist/${productId}`)
        setWishlistIds(data.wishlist.map((id) => id.toString()))
        const isAdded = data.wishlist.some((id) => id.toString() === productId)
        toast.success(isAdded ? 'Added to wishlist! ♡' : 'Removed from wishlist')
      } catch {
        toast.error('Something went wrong')
      }
    },
    [user]
  )

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  )

  return (
    <WishlistContext.Provider value={{ wishlistIds, setWishlistIds, toggle, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)
