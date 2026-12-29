import { useEffect, useState, type ReactNode } from 'react'
import { Benefits } from './Benefits'
import { Catalog, type CatalogActions, type CatalogLayout } from './Catalog'
import { Contacts } from './Contacts'
import { Delivery } from './Delivery'
import { Hero } from './Hero'
import { HorecaSection } from './HorecaSection'
import type { Navigate } from './navigation'

/** Ссылка на сайт с #price-list сразу открывает каталог списком: её удобно отправлять кафе. */
const PRICE_HASH = '#price-list'

interface HomePageProps extends CatalogActions {
  onNavigate: Navigate
  animate: boolean
  /** Блок над каталогом, например прошлый заказ. */
  notice: ReactNode
}

export function HomePage({ onNavigate, animate, notice, ...catalog }: HomePageProps) {
  const [layout, setLayout] = useState<CatalogLayout>(() =>
    typeof window !== 'undefined' && window.location.hash === PRICE_HASH ? 'list' : 'grid',
  )

  useEffect(() => {
    if (window.location.hash === PRICE_HASH) {
      document.getElementById('price-list')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  const openPriceList = () => setLayout('list')

  return (
    <main className={`flex-1 bg-canvas ${animate ? 'animate-fade' : ''}`}>
      <Hero onOpenPriceList={openPriceList} />
      <Benefits />
      <Catalog {...catalog} notice={notice} layout={layout} onLayout={setLayout} />
      <HorecaSection onOpenPriceList={openPriceList} onOpenFullForm={() => onNavigate('horeca')} />
      <Delivery />
      <Contacts />
    </main>
  )
}
