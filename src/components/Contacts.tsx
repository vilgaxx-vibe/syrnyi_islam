import { ExternalLink, MapPin, MessageCircle } from 'lucide-react'
import { useI18n } from '../i18n'
import { site } from '../data/site'
import { Reveal } from './ui/Reveal'
import { button, card } from './ui/styles'

export function Contacts() {
  const { t } = useI18n()
  return (
    <section id="contacts" className="section bg-subtle">
      <Reveal className="page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="title-2">{t('Ждем вас в маркете «Сырный»')}</h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-sm text-muted">{t('График работы')}</dt>
              <dd className="mt-1 font-display text-xl font-bold">{site.scheduleShort}</dd>
              <dd className="mt-1 text-muted">{t('Ежедневно, без выходных и перерывов')}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t('Связь и соцсети')}</dt>
              <dd className="mt-1">
                {t('WhatsApp / Тел:')} <span className="font-semibold whitespace-nowrap">{site.phoneDisplay}</span>
              </dd>
              <dd>
                Instagram:{' '}
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={button.link}>
                  {site.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button.primary} mt-6 max-sm:w-full`}
          >
            <MessageCircle className="size-5" aria-hidden />
            WhatsApp
          </a>
        </div>

        <div className={`${card} flex flex-col justify-between gap-8 p-6 sm:p-8`}>
          <div>
            <MapPin className="size-9 text-brand" strokeWidth={1.5} aria-hidden />
            <p className="mt-5 text-sm text-muted">{t('Адрес')}</p>
            <p className="title-3 mt-1 md:text-2xl">{t(site.addressShort)}</p>
            <p className="mt-2 leading-relaxed text-muted">{t(site.addressLandmark)}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.twoGisUrl} target="_blank" rel="noopener noreferrer" className={`${button.secondary} flex-1`}>
              {t('Открыть в 2ГИС')}
              <ExternalLink className="size-4" aria-hidden />
            </a>
            <a
              href={site.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button.secondary} flex-1`}
            >
              {t('Google Карты')}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
