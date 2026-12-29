# Маркет «Сырный»

React, TypeScript, Vite, Tailwind CSS.

- `npm install`, затем `npm run dev`: запуск на компьютере
- `npm run lint` и `npm run build`: проверка и сборка в папку `dist`

Что где менять:

- `src/data/site.ts`: телефон, WhatsApp, адрес, часы, соцсети
- `src/data/company.ts`: реквизиты компании
- `src/data/products.ts`: товары и цены. Товар закончился: добавьте ему строку `outOfStock: true`
- `public/images`: главное фото и кухня, `public/products`: картинки товаров
- `src/index.css`: цвета, шрифты, скругления

Языки (русский, кыргызский, английский):

- `src/i18n/messages.ts`: все переводы, слева русский текст, справа кыргызский и английский
- `npm run i18n`: проверка, что у каждого текста есть перевод

Поиск Google:

- `src/seo.ts`: заголовок, описание и данные о магазине
- `npm run build` создаёт готовые страницы `/`, `/ky/`, `/en/`, а также `robots.txt` и `sitemap.xml`
- при переезде на свой домен поменяйте `url` в `src/data/site.ts`
- вместе с номером магазина поставьте там же `isTestNumber = false`
