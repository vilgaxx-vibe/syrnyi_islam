export type View = 'home' | 'horeca' | 'legal'
export type Navigate = (view: View, sectionId?: string) => void

export const navItems: { label: string; view: View; section?: string }[] = [
  { label: 'Каталог', view: 'home', section: 'catalog' },
  { label: 'Для кафе и бизнеса', view: 'horeca' },
  { label: 'Доставка', view: 'home', section: 'delivery' },
  { label: 'Контакты', view: 'home', section: 'contacts' },
]
