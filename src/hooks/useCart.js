import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'chocogaarden-cart-v1'

function readCart() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && typeof item.id === 'string' && typeof item.qty === 'number' && item.qty > 0)
      .map((item) => ({
        id: item.id,
        name: item.name || 'Palasar syrup',
        price: typeof item.price === 'number' ? item.price : null,
        image: item.image || '',
        url: item.url || '',
        qty: Math.max(1, Math.floor(item.qty)),
      }))
  } catch {
    return []
  }
}

export function useCart() {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage can be unavailable in private browsing — cart still works in memory.
    }
  }, [items])

  const addItem = useCallback((product, qty = 1) => {
    if (!product?.id) return
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name || 'Palasar syrup',
          price: typeof product.price === 'number' ? product.price : null,
          image: product.image || '',
          url: product.url || '',
          qty,
        },
      ]
    })
  }, [])

  const updateQty = useCallback((id, delta) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = items.reduce(
    (sum, item) => sum + (typeof item.price === 'number' ? item.price * item.qty : 0),
    0,
  )

  return { items, count, subtotal, addItem, updateQty, removeItem, clearCart }
}
