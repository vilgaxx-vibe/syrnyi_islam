import { useEffect, useState } from 'react'
import { Benefits } from './Benefits'
import { Catalog, type CatalogActions, type CatalogLayout } from './Catalog'
import { Contacts } from './Contacts'
import { Delivery } from './Delivery'
import { Hero } from './Hero'
import { HorecaSection } from './HorecaSection'
import type { Navigate } from './navigation'

/** Ссылка на сайт с #price-list сразу открывает каталог списком: её удобно отправлять кафе. */
const PRICE_HASH = '#price-list'

export function HomePage({ onNavigate, ...catalog }: CatalogActions & { onNavigate: Navigate }) {
  const [layout, setLayout] = useState<CatalogLayout>(() => (window.location.hash === PRICE_HASH ? 'list' : 'grid'))

  useEffect(() => {
    if (window.location.hash === PRICE_HASH) {
      document.getElementById('price-list')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  const openPriceList = () => setLayout('list')

  return (
    <main className="flex-1 animate-fade bg-canvas">
      <Hero onOpenPriceList={openPriceList} />
      <Benefits />
      <Catalog {...catalog} layout={layout} onLayout={setLayout} />
      <HorecaSection onOpenPriceList={openPriceList} onOpenFullForm={() => onNavigate('horeca')} />
      <Delivery />
      <Contacts />
    </main>
  )
}
