import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]')
    } catch {
      return []
    }
  })

  const saveItems = useCallback((newItems) => {
    setItems(newItems)
    localStorage.setItem('cart', JSON.stringify(newItems))
  }, [])

  const addItem = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product_id === product.id)
      let newItems
      if (existing) {
        newItems = prev.map((i) =>
          i.product_id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      } else {
        newItems = [
          ...prev,
          {
            product_id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            type: product.type,
            quantity,
          },
        ]
      }
      localStorage.setItem('cart', JSON.stringify(newItems))
      return newItems
    })
  }, [])

  const removeItem = useCallback((productId) => {
    saveItems(items.filter((i) => i.product_id !== productId))
  }, [items, saveItems])

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return
    saveItems(
      items.map((i) =>
        i.product_id === productId ? { ...i, quantity } : i
      )
    )
  }, [items, saveItems])

  const clearCart = useCallback(() => {
    saveItems([])
  }, [saveItems])

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
