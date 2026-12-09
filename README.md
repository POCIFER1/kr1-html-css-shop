# ЗОЛОТАЯ ДРЕЛЬ

Витрина электроинструментов, садовой техники, оснастки и пылесосов.

## https://pocifer1.github.io/kr1-html-css-shop/

## Запуск

Требуется Node.js 20.19+ в ветке 20 или Node.js 22.12+.

```sh
npm ci
npm run dev
```

`npm run build` собирает сайт в `dist/`. Команда `npm run preview` запускает локальный просмотр сборки. Для размещения на GitHub Pages публикуйте содержимое `dist/`. Относительные пути к ресурсам позволяют разместить сайт в подкаталоге репозитория.

## Структура

- HTML-файлы в корне служат точками входа Vite. По старому адресу `vacuum-cleaners.html` каталог сразу открывается с категорией «Пылесосы».
- `src/main.jsx` подключает React и общие элементы навигации.
- `src/pages.jsx` содержит главную, каталог, страницу «О нас», контакты и шаблон страницы товара. Плеер YouTube и виджет Яндекс Карт загружаются по нажатию.
- `src/products.js` хранит описания, фотографии и цены товаров.
- `src/product-pricing.js` форматирует цены, вычисляет скидку и выводит краткую сводку по товару в консоль Chrome на главной странице и страницах товаров.
- `src/OrderDialog.jsx` показывает выбранный товар и проверяет поля заявки. Данные остаются в браузере.
- `src/ShopPages.jsx` содержит избранное, корзину и личный кабинет. Списки и профиль хранятся в localStorage. Форма заявки подставляет имя и почту из профиля.
- `css/style.css` содержит адаптивные стили, `public/sitemap.xml` — карту сайта.

## Проверка доступности и адаптивности

1. Выполните `npm ci`, `npm run build` и `npm run preview`. Откройте в Chrome адрес из терминала, обычно `http://localhost:4173/`.
2. Откройте DevTools клавишей F12. На вкладке **Lighthouse** выберите **Navigation**, **Mobile** и категорию **Accessibility**. Нажмите **Analyze page load**.
3. В меню **⋮** отчёта выберите **Save as HTML** или сделайте скриншот с адресом страницы и оценкой. Повторите с **Desktop** и нужными страницами. Для проверки открытой таблицы или формы выберите режим **Snapshot** после открытия элемента. Готовые HTML-отчёты находятся в `reports/lighthouse/`.
4. Для проверки адаптивности включите панель устройств в DevTools с помощью Ctrl+Shift+M. Откройте «Сравнить цены» в каталоге и форму «Заказать» на ширине 320–375 px. Чтобы узнать, какой файл картинки выбрал браузер, выделите элемент `img` во вкладке **Elements** и выполните `$0.currentSrc` в **Console**.
5. Для проверки JavaScript откройте `product.html` и вкладку **Console**. После перезагрузки появится запись «Карточка товара» с ценой, скидкой, статусом заявки и кратким описанием.

## Фото первого экрана

`images/golden-drill-hero.jpg` создано встроенным ImageGen. Промпт:

> Premium industrial brand campaign photograph for a hardware storefront hero, ultra wide landscape 3:2 intended for a wide letterbox crop. An unbranded precision black cordless drill with subtle golden yellow housing accents, a black battery pack and a short steel bit, standing on a dark charcoal monolithic workbench. The drill is fully in frame standing in the right third, occupying about half the image height, with generous breathing room above and below for a 2.5:1 crop. The left half is near-black negative space for website typography. Deep black and graphite scene, hard directional studio side-light, restrained warm gold highlights on the drill and fine dust texture on the concrete, luxury industrial product photography, physically believable proportions. No text, logos, watermark, graphics, people, or orange hues.

## Фото новых товаров

Фотографии созданы встроенным ImageGen. Общий промпт:

> Square 1:1 product catalogue photo of one [subject]. Isolated and centered with 13% blank margins on every side on seamless pure neutral white studio background. Soft restrained shadows, sharply defined realistic retail hardware, no labels, no typography, no logos, no people, no additional objects.

- `images/angle-grinder.jpg` — compact black and muted brass-yellow cordless angle grinder with disc guard, viewed in three-quarter profile with the full tool visible.
- `images/jigsaw.jpg` — black and muted brass-yellow handheld cordless jigsaw with a flat steel sole plate and short blade, full product in three-quarter view.
- `images/garden-trimmer.jpg` — black and muted brass-yellow cordless garden grass string trimmer, full length diagonal from lower left to upper right, including shaft and cutting head.
- `images/drill-bits.jpg` — open compact matte black drill bit case with a neatly arranged set of silver twist drill bits and driver bits, viewed in three-quarter perspective.

## Портреты авторов отзывов

Созданы встроенным ImageGen. Промпт для каждого портрета:

> Generate a square 1:1 realistic editorial headshot of a [subject]. Fictional customer avatar for a Russian hardware shop prototype. Face centered, shoulders visible, generous blank border for circular crop, soft window light, warm light-gray seamless workshop-inspired background, believable natural skin texture. No accessories, no text, no logo.

- `images/review-alexey.jpg` — fictional 38-year-old man with short brown hair and light stubble, charcoal overshirt.
- `images/review-elena.jpg` — fictional 34-year-old woman with shoulder-length dark brown hair, natural smile, dark olive sweater.
- `images/review-dmitry.jpg` — fictional 49-year-old man with cropped salt-and-pepper hair and dark green work jacket.

## Примеры на Go

`go-examples/pricing.go` содержит расчёт процента скидки и стоимости одной позиции в корзине. Это отдельные функции, интерфейс React использует свою логику.

## Автор

Перьков Иван Владимирович, группа ЭФБО-02-25.
