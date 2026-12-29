import { MessageCircle } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { paymentMethods } from '../data/options'
import { site } from '../data/site'
import { openWhatsApp, orderLink, type CartItem } from '../lib/whatsapp'
import { PaymentHint } from './PaymentDetails'
import { OrderTotal } from './OrderTotal'
import { Dialog } from './ui/Dialog'
import { Field, PhoneField, TextField } from './ui/Field'
import { QtyStepper } from './ui/QtyStepper'
import { RemovableItem } from './ui/RemovableItem'
import { SafeImage } from './ui/SafeImage'
import { SentNotice } from './ui/SentNotice'
import { button, choice, input } from './ui/styles'

const methods = {
  delivery: { label: 'Доставка по Ошу', message: 'Доставка по г. Ош' },
  pickup: { label: 'Самовывоз', message: 'Самовывоз (ул. Алайская, 35А)' },
}
type Method = keyof typeof methods

interface CheckoutDialogProps {
  items: CartItem[]
  onChangeQty: (id: string, delta: number) => void
  onClear: () => void
  onClose: () => void
  onGoToCatalog: () => void
  /** Заказ передан в WhatsApp: запоминаем его, чтобы можно было повторить. */
  onSent: () => void
  notice: ReactNode
}

export function CheckoutDialog({
  items,
  onChangeQty,
  onClear,
  onClose,
  onGoToCatalog,
  onSent,
  notice,
}: CheckoutDialogProps) {
  const { t, price } = useI18n()
  const [method, setMethod] = useState<Method>('delivery')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState(paymentMethods[0])
  const [sentLink, setSentLink] = useState('')

  // Корзина очищается после отправки: заказ сохранён и повторяется одной кнопкой.
  const finish = () => {
    onClear()
    onClose()
  }

  if (sentLink) {
    return (
      <Dialog title={t('Оформление заказа')} onClose={finish}>
        <SentNotice
          title={t('Заказ готов к отправке')}
          text={t('После этого менеджер подтвердит наличие и время. Этот заказ потом можно повторить одной кнопкой.')}
          link={sentLink}
        >
          <button type="button" className={button.primary} onClick={finish}>
            {t('Вернуться в маркет «Сырный»')}
          </button>
        </SentNotice>
      </Dialog>
    )
  }

  if (items.length === 0) {
    return (
      <Dialog title={t('Корзина и оформление заказа')} onClose={onClose}>
        <div className="flex animate-rise flex-col items-center gap-5 px-6 py-10 text-center">
          <p className="text-muted">{t('Список заказа пуст. Вернитесь в каталог, чтобы выбрать продукты.')}</p>
          <button type="button" className={button.primary} onClick={onGoToCatalog}>
            {t('Перейти в каталог')}
          </button>
          {notice}
        </div>
      </Dialog>
    )
  }

  return (
    <Dialog
      title={t('Корзина и оформление заказа')}
      description={`${t('Маркет «Сырный»')} • ${t(site.addressShort)}`}
      variant="wide"
      onClose={onClose}
    >
      <div className="grid overflow-y-auto lg:grid-cols-[1.2fr_1fr]">
        <section className="p-5 sm:p-6 lg:border-r lg:border-line">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-semibold">{t('Выбранные товары')}</h3>
            <button type="button" onClick={onClear} className={`${button.link} text-danger hover:text-danger`}>
              {t('Очистить список')}
            </button>
          </div>
          <ul className="divide-y divide-line">
            {items.map(({ product, qty }) => (
              <RemovableItem key={product.id} qty={qty} onChange={(delta) => onChangeQty(product.id, delta)}>
                {(change) => (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
                    <SafeImage src={product.image} alt="" className="size-16 shrink-0 rounded-control" />
                    <div className="min-w-0 flex-1 basis-40">
                      <p className="leading-snug font-medium">{t(product.name)}</p>
                      <p className="mt-1 text-sm text-muted">{t(product.pack)}</p>
                      <p className="text-sm text-muted tabular-nums">
                        {price(product.wholesalePrice)}
                        {', '}
                        {t('розница')} {price(product.retailPrice)}
                      </p>
                    </div>
                    <QtyStepper name={t(product.name)} qty={qty} onChange={change} className="max-sm:ml-20" />
                  </div>
                )}
              </RemovableItem>
            ))}
          </ul>
          <div className="mt-2 rounded-control bg-subtle p-4">
            <OrderTotal items={items} />
          </div>
        </section>

        <form
          className="flex flex-col gap-4 border-t border-line p-5 sm:p-6 lg:border-t-0"
          onSubmit={(event) => {
            event.preventDefault()
            const link = orderLink(items, {
              deliveryMethod: methods[method].message,
              paymentMethod: payment,
              name,
              phone,
              address: method === 'delivery' ? address : '',
            })
            openWhatsApp(link)
            setSentLink(link)
            onSent()
          }}
        >
          <fieldset>
            <legend className="mb-3 font-semibold">{t('Детали получения')}</legend>
            <div className="grid gap-3 min-[420px]:grid-cols-2">
              {(Object.keys(methods) as Method[]).map((key) => (
                <label key={key} className={choice}>
                  <input
                    type="radio"
                    name="method"
                    checked={method === key}
                    onChange={() => setMethod(key)}
                    className="size-4 shrink-0 accent-brand outline-none"
                  />
                  {t(methods[key].label)}
                </label>
              ))}
            </div>
          </fieldset>
          <TextField
            label={t('Ваше имя *')}
            name="name"
            autoComplete="name"
            required
            placeholder={t('Например, Айгуль')}
            value={name}
            onValue={setName}
          />
          <PhoneField label={t('Телефон / WhatsApp *')} required value={phone} onValue={setPhone} />
          {method === 'delivery' ? (
            <TextField
              label={t('Адрес доставки в г. Ош *')}
              name="address"
              autoComplete="street-address"
              required
              placeholder={t('Улица, дом, ориентир')}
              value={address}
              onValue={setAddress}
            />
          ) : (
            <p className="animate-rise rounded-control bg-brand-soft p-4 text-[15px] leading-relaxed">
              {t('Забирайте по адресу: {address} ({hours}).', {
                address: t(site.addressShort),
                hours: site.scheduleShort,
              })}
            </p>
          )}
          <Field label={t('Способ оплаты')}>
            <select
              name="payment"
              className={input}
              value={payment}
              onChange={(event) => setPayment(event.target.value)}
            >
              {paymentMethods.map((option) => (
                <option key={option} value={option}>
                  {t(option)}
                </option>
              ))}
            </select>
          </Field>
          <PaymentHint method={payment} />
          <button type="submit" className={`${button.primary} mt-1 w-full shrink-0`}>
            <MessageCircle className="size-5" aria-hidden />
            {t('Отправить заказ в WhatsApp')}
          </button>
        </form>
      </div>
    </Dialog>
  )
}
