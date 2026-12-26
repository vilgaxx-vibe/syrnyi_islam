import { useEffect, useState } from 'react'
import { products } from '../data/products'
import { CART_KEY, readSaved, writeSaved } from './storage'
import type { CartItem } from './whatsapp'

type Quantities = Record<string, number>

function readCart(): Quantities {
  try {
    const saved: unknown = JSON.parse(readSaved(CART_KEY) ?? 'null')
    if (!saved || typeof saved !== 'object') return {}
    const known = new Set(products.map((product) => product.id))
    return Object.fromEntries(
      Object.entries(saved)
        .filter(([id, qty]) => known.has(id) && typeof qty === 'number' && qty >= 1)
        .map(([id, qty]) => [id, Math.floor(qty as number)]),
    )
  } catch {
    return {}
  }
}

export function useCart() {
  const [quantities, setQuantities] = useState<Quantities>(readCart)

  useEffect(() => {
    writeSaved(CART_KEY, JSON.stringify(quantities))
  }, [quantities])

  const items: CartItem[] = products
    .filter((product) => quantities[product.id] > 0)
    .map((product) => ({ product, qty: quantities[product.id] }))

  const changeQty = (id: string, delta: number) =>
    setQuantities((current) => {
      const next = { ...current }
      const qty = (current[id] ?? 0) + delta
      if (qty > 0) next[id] = qty
      else delete next[id]
      return next
    })

  return {
    items,
    quantities,
    count: items.reduce((sum, item) => sum + item.qty, 0),
    changeQty,
    clear: () => setQuantities({}),
  }
}
