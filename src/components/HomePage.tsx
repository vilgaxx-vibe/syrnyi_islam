import type { Product } from '../data/products'
import { Benefits } from './Benefits'
import { Catalog } from './Catalog'
import { Contacts } from './Contacts'
import { Delivery } from './Delivery'
import { Hero } from './Hero'
import { HorecaSection } from './HorecaSection'
import type { Navigate } from './navigation'

interface HomePageProps {
  quantities: Record<string, number>
  onAdd: (product: Product) => void
  onChangeQty: (id: string, delta: number) => void
  onNavigate: Navigate
  onOpenCheckout: () => void
}

export function HomePage({ quantities, onAdd, onChangeQty, onNavigate, onOpenCheckout }: HomePageProps) {
  return (
    <main className="flex-1 animate-fade">
      <Hero />
      <Benefits />
      <Catalog quantities={quantities} onAdd={onAdd} onChangeQty={onChangeQty} onOpenCheckout={onOpenCheckout} />
      <HorecaSection quantities={quantities} onAdd={onAdd} onOpenFullForm={() => onNavigate('horeca')} />
      <Delivery />
      <Contacts />
    </main>
  )
}
