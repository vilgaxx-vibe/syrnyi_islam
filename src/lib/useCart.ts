import { useEffect, useState } from 'react'
import { products, type Product } from '../data/products'
import { CART_KEY, LAST_ORDER_KEY, readSaved, writeSaved } from './storage'
import type { CartItem } from './whatsapp'

type Quantities = Record<string, number>

export interface LastOrder {
  items: CartItem[]
  /** Товары прошлого заказа, которых сейчас нет в наличии. */
  missing: Product[]
}

/** Читает сохранённые количества и отбрасывает удалённые товары и испорченные данные. */
function readQuantities(key: string): Quantities {
  try {
    const saved: unknown = JSON.parse(readSaved(key) ?? 'null')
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

/** Товары, которых нет в наличии, в заказ не попадают. */
const toItems = (quantities: Quantities): CartItem[] =>
  products
    .filter((product) => quantities[product.id] > 0 && !product.outOfStock)
    .map((product) => ({ product, qty: quantities[product.id] }))

export function useCart() {
  const [quantities, setQuantities] = useState(() => readQuantities(CART_KEY))
  const [lastQuantities, setLastQuantities] = useState(() => readQuantities(LAST_ORDER_KEY))

  useEffect(() => {
    writeSaved(CART_KEY, JSON.stringify(quantities))
  }, [quantities])

  const items = toItems(quantities)
  const lastItems = toItems(lastQuantities)
  const lastOrder: LastOrder | null = lastItems.length
    ? { items: lastItems, missing: products.filter(({ id, outOfStock }) => outOfStock && lastQuantities[id] > 0) }
    : null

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
    lastOrder,
    rememberOrder: () => {
      const order = Object.fromEntries(items.map(({ product, qty }) => [product.id, qty]))
      writeSaved(LAST_ORDER_KEY, JSON.stringify(order))
      setLastQuantities(order)
    },
    repeatOrder: () => setQuantities(Object.fromEntries(lastItems.map(({ product, qty }) => [product.id, qty]))),
  }
}
