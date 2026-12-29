import { renderToString } from 'react-dom/server'
import App from './App'
import { site } from './data/site'
import { langPath, languages, type Lang } from './i18n'
import { I18nProvider } from './i18n/I18nProvider'
import { headTags } from './seo'

/** Готовый текст страницы: его видят поисковики и посетители до загрузки скрипта. */
export const renderPage = (lang: Lang) => ({
  head: headTags(lang),
  body: renderToString(
    <I18nProvider initialLang={lang}>
      <App />
    </I18nProvider>,
  ),
})

export const pages = languages.map(({ id }) => ({ lang: id, path: langPath(id), url: site.url + langPath(id) }))
export const siteUrl = site.url
