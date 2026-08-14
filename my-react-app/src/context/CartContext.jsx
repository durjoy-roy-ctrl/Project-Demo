import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [orders, setOrders] = useState([])

  function addToCart(listing, litres = 50) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === listing.id)
      if (existing) {
        return prev.map((i) =>
          i.id === listing.id ? { ...i, litres: i.litres + litres } : i
        )
      }
      return [...prev, { ...listing, litres }]
    })
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function updateLitres(id, litres) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, litres: Math.max(1, litres) } : i))
    )
  }

  function clearCart() {
    setItems([])
  }

  function placeOrder(address) {
    const order = {
      id: Date.now(),
      items,
      address,
      total: items.reduce((sum, i) => sum + i.pricePerLitre * i.litres, 0),
      date: new Date().toLocaleDateString(),
      status: 'Pending',
    }
    setOrders((prev) => [order, ...prev])
    clearCart()
    return order
  }

  const value = { items, addToCart, removeFromCart, updateLitres, clearCart, orders, placeOrder }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
