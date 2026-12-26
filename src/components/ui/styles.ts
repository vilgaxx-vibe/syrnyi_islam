const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 text-[15px] font-semibold ' +
  'transition-[background-color,border-color,color,scale,translate,box-shadow] duration-300 ease-smooth ' +
  'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-100 ' +
  'disabled:pointer-events-none disabled:opacity-50'

export const button = {
  primary: `${base} bg-brand text-white hover:bg-brand-strong hover:shadow-card`,
  secondary: `${base} border border-line bg-white text-ink hover:border-brand hover:text-brand hover:shadow-card`,
  link:
    'group/link inline-flex min-h-11 items-center gap-2 rounded-control text-[15px] font-semibold text-brand ' +
    'underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color,opacity] duration-300 ' +
    'hover:text-brand-strong hover:decoration-current active:opacity-60',
  icon:
    'inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink ' +
    'transition-[background-color,color,scale] duration-300 ease-smooth hover:bg-subtle hover:text-brand active:scale-90',
}

/** Иконка-стрелка, которая сдвигается при наведении на ссылку. */
export const arrow = 'size-4 shrink-0 transition-[translate] duration-300 ease-smooth'

export const input =
  'min-h-12 w-full rounded-control border border-gray-400 bg-white px-4 text-base text-ink placeholder:text-gray-500 ' +
  'transition-[border-color,box-shadow] duration-300 hover:border-gray-500 ' +
  'focus:border-brand focus:ring-3 focus:ring-brand/20 focus:outline-none'

export const card = 'rounded-card border border-line bg-white'

export const choice =
  'flex min-h-12 items-center gap-3 rounded-control border border-line bg-white px-4 py-2 text-[15px] font-medium ' +
  'transition-[background-color,border-color,scale] duration-300 ease-smooth hover:border-brand active:scale-[0.98] has-checked:border-brand has-checked:bg-brand-soft ' +
  'has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand'
