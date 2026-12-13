import { useState } from 'react';
import ContactDetails from './ContactDetails';
import ProductCard, { ProductPrice } from './ProductCard';
import ProductActions from './ProductActions';
import ToolFinder from './ToolFinder';
import { faq } from './home-content';
import { address, mapWidget } from './contact-details';
import { products, tools } from './products';
import { calculateDiscount, formatPrice } from './product-pricing';
import heroPhoto from '../images/golden-drill-hero.jpg';
import heroSmall from '../images/golden-drill-hero-480.jpg';
import heroMedium from '../images/golden-drill-hero-960.jpg';
import workshopPhoto from '../images/workshop-hero.jpg';
import workshopSmall from '../images/workshop-hero-480.jpg';
import workshopMedium from '../images/workshop-hero-960.jpg';
import alexeyPortrait from '../images/review-alexey.jpg';
import elenaPortrait from '../images/review-elena.jpg';
import dmitryPortrait from '../images/review-dmitry.jpg';

export const categories = [
  { value: 'all', label: 'Все товары' },
  { value: 'power', label: 'Электроинструменты' },
  { value: 'garden', label: 'Садовая техника' },
  { value: 'accessories', label: 'Оснастка' },
  { value: 'cleaning', label: 'Пылесосы' },
];

const reviews = [
  {
    name: 'Алексей Морозов',
    portrait: alexeyPortrait,
    portraitAlt: 'Сгенерированный портрет мужчины с короткими тёмными волосами и щетиной',
    product: 'Дрель',
    quote: 'Сверлил отверстия под полки. Дрель удобно лежит в руке, а на малых оборотах легко начать отверстие точно по разметке.',
  },
  {
    name: 'Елена Волкова',
    portrait: elenaPortrait,
    portraitAlt: 'Сгенерированный портрет женщины с тёмными волосами до плеч',
    product: 'Шуруповёрт',
    quote: 'Собрала комод и два стеллажа. Удобно менять направление вращения, особенно когда приходится поправить крепёж.',
  },
  {
    name: 'Дмитрий Соколов',
    portrait: dmitryPortrait,
    portraitAlt: 'Сгенерированный портрет мужчины с короткими седыми волосами',
    product: 'Садовый триммер',
    quote: 'Подровнял траву вдоль дорожки и вокруг деревьев, куда газонокосилка не достаёт.',
  },
];

function Breadcrumbs({ current, parent }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a href="index.html">Главная</a>
      {parent && <a href="catalog.html">Каталог</a>}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function ProductGrid({ items, onOrder, heading = 'h3' }) {
  return (
    <div className="products-grid">
      {items.map((product) => (
        <ProductCard product={product} key={product.id} onOrder={onOrder} Heading={heading} />
      ))}
    </div>
  );
}

function ExternalEmbed({ className, label, title, src }) {
  const [open, setOpen] = useState(false);

  return (
    <details className={`external-embed ${className}`} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{label}</summary>
      {open && <iframe src={src} title={title} allowFullScreen />}
    </details>
  );
}

export function HomePage({ onOrder }) {
  return (
    <>
      <section className="container hero" id="nav-site">
        <div className="hero__content">
          <h1>Инструменты для любых задач</h1>
          <p>Для ремонта, мастерской и ухода за домом.</p>
          <div className="feature-actions">
            <a className="button button--primary" href="catalog.html">Смотреть каталог</a>
            <a className="button button--outline" href="#tool-finder">Подобрать инструмент</a>
          </div>
        </div>
        <div className="hero__media">
          <img src={heroPhoto} alt="Чёрно-жёлтая аккумуляторная дрель на тёмном верстаке"
            width="1536" height="1024" fetchPriority="high"
            srcSet={`${heroSmall} 480w, ${heroMedium} 960w, ${heroPhoto} 1536w`}
            sizes="(max-width: 672px) calc(100vw - 2rem), (max-width: 1328px) max(33rem, calc(54vw - 1.62rem)), 43.2rem" />
        </div>
      </section>

      <section className="container section category-section" id="advantages" aria-labelledby="categories-title">
        <h2 id="categories-title">Категории товаров</h2>
        <nav className="categories" aria-labelledby="categories-title">
          {categories.slice(1).map(({ value, label }) => (
            <a key={value} href={`catalog.html?category=${value}`}>{label}<span aria-hidden="true">→</span></a>
          ))}
        </nav>
      </section>

      <ToolFinder onOrder={onOrder} />

      <section className="container section" id="popular">
        <div className="section-heading">
          <h2>Популярные товары</h2>
          <a className="text-link" href="catalog.html">Весь каталог</a>
        </div>
        <ProductGrid items={tools} onOrder={onOrder} />
      </section>

      <section className="container section">
        <div className="drill-demo">
          <div>
            <h2>Дрель в работе</h2>
            <p>Как выглядит сверление направляющих отверстий в дереве нашей дрелью.</p>
            <a className="text-link" href="https://www.youtube.com/watch?v=iXBxhqKhG6A">Открыть на YouTube</a>
          </div>
          <ExternalEmbed className="drill-demo__embed" label="Загрузить видео"
            src="https://www.youtube-nocookie.com/embed/iXBxhqKhG6A" title="Демонстрация сверления дерева" />
        </div>
      </section>
    </>
  );
}

function readFilters(initialCategory) {
  const query = new URLSearchParams(window.location.search);
  return {
    category: categories.find(({ value }) => value === query.get('category'))?.value ?? initialCategory,
    maxPrice: query.get('max-price') ?? '',
  };
}

function PriceComparison({ items }) {
  return (
    <details className="price-comparison">
      <summary>Сравнить цены</summary>
      <table className="price-comparison__table">
        <caption className="visually-hidden">Цены товаров из текущей подборки</caption>
        <thead>
          <tr>
            <th scope="col">Товар</th>
            <th scope="col">Цена</th>
            <th scope="col">Скидка</th>
          </tr>
        </thead>
        <tbody>
          {items.map((product) => {
            const { amount } = calculateDiscount(product);
            return (
              <tr key={product.name}>
                <th scope="row">{product.page ? <a href={product.page}>{product.name}</a> : product.name}</th>
                <td>{formatPrice(product.price)}</td>
                <td>{amount > 0 ? formatPrice(amount) : 'Нет'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </details>
  );
}

export function CatalogPage({ onOrder, initialCategory = 'all' }) {
  const [filters, setFilters] = useState(() => readFilters(initialCategory));
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);

  function applyFilters(next) {
    setFilters(next);
    const url = new URL(window.location.href);
    if (next.category === initialCategory) url.searchParams.delete('category');
    else url.searchParams.set('category', next.category);
    if (next.maxPrice === '') url.searchParams.delete('max-price');
    else url.searchParams.set('max-price', next.maxPrice);
    window.history.replaceState(null, '', url);
  }

  const visible = products.filter((product) =>
    (filters.category === 'all' || product.category === filters.category) &&
    (filters.maxPrice === '' || product.price <= Number(filters.maxPrice))
  );

  return (
    <div className="container page">
      <Breadcrumbs current="Каталог" />
      <h1>Каталог</h1>
      <div className="catalog-layout">
        <fieldset className="filters">
          <legend className="visually-hidden">Фильтры каталога</legend>
          <div className="category-filter">
            <label htmlFor="category">Категория</label>
            <select id="category" value={filters.category}
              onChange={(event) => applyFilters({ ...filters, category: event.target.value })}>
              {categories.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <form className="price-filter" onSubmit={(event) => {
            event.preventDefault();
            applyFilters({ ...filters, maxPrice });
          }}>
            <label htmlFor="max-price">Цена до, ₽</label>
            <input id="max-price" type="number" min="0" value={maxPrice} placeholder="Например, 10 000"
              onChange={(event) => setMaxPrice(event.target.value)} />
            <button className="button button--outline" type="submit">Применить</button>
          </form>
          {(filters.category !== 'all' || maxPrice !== '' || filters.maxPrice !== '') && (
            <button type="button" className="text-link" onClick={() => {
              setMaxPrice('');
              applyFilters({ category: 'all', maxPrice: '' });
            }}>Сбросить фильтры</button>
          )}
        </fieldset>
        <section className="catalog-results" aria-label="Товары">
          <p className="result-count" role="status">Товаров в подборке: {visible.length}</p>
          {visible.length ? <>
            <PriceComparison items={visible} />
            <ProductGrid items={visible} onOrder={onOrder} heading="h2" />
          </>
            : <div className="empty-state"><h2>Товары не найдены</h2><p>Измените категорию или увеличьте максимальную цену.</p></div>}
        </section>
      </div>
    </div>
  );
}

function Reviews() {
  return (
    <section className="about-reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">Отзывы</h2>
      <p className="about-reviews__note">Отзывы и их авторы вымышлены. Портреты сгенерированы.</p>
      <div className="about-reviews__grid">
        {reviews.map(({ name, portrait, portraitAlt, product, quote }) => (
          <figure className="about-reviews__item" key={name}>
            <blockquote><p>«{quote}»</p></blockquote>
            <figcaption>
              <img className="about-reviews__avatar" src={portrait} alt={portraitAlt}
                width="56" height="56" loading="lazy" />
              <span><strong>{name}</strong><span>{product}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <div className="container page">
      <Breadcrumbs current="О нас" />
      <h1>О нас</h1>
      <section className="about-intro" aria-labelledby="about-title">
        <div className="about-intro__content">
          <h2 id="about-title">Золотая дрель</h2>
          <p>Мы собрали инструменты для разных задач: от сборки мебели и работы в мастерской до ухода за садом и уборки дома.</p>
          <p>В каталоге можно сравнить цены, выбрать нужную категорию и подобрать оснастку для инструмента.</p>
          <a className="button button--primary" href="catalog.html">Смотреть каталог</a>
        </div>
        <img className="about-intro__image" src={workshopPhoto} width="1536" height="1024"
          srcSet={`${workshopSmall} 480w, ${workshopMedium} 960w, ${workshopPhoto} 1536w`}
          sizes="(max-width: 672px) calc(100vw - 2rem), (max-width: 1328px) calc(55vw - 1.65rem), 44rem"
          alt="Чёрно-оранжевая аккумуляторная дрель и свёрла на верстаке" />
      </section>
      <section className="about-guide" aria-labelledby="about-guide-title">
        <div>
          <h2 id="about-guide-title">Как подобрать инструмент</h2>
          <p>Начните с задачи и материала. Один и тот же инструмент может потребовать разной оснастки для дерева, металла или крепежа.</p>
        </div>
        <ul>
          <li><h3>Сравните варианты</h3><p>Выберите категорию и откройте таблицу цен в каталоге.</p><a href="catalog.html">Открыть каталог</a></li>
          <li><h3>Проверьте оснастку</h3><p>Подберите свёрла и биты под материал и крепёж.</p><a href="catalog.html?category=accessories">Посмотреть оснастку</a></li>
          <li><h3>Уточните детали</h3><p>Сформулируйте вопрос о товаре, совместимости или доставке.</p><a href="contacts.html#feedback">Перейти к обратной связи</a></li>
        </ul>
      </section>
      <Reviews />
    </div>
  );
}

export function ProductPage({ product, onOrder }) {
  return (
    <div className="container page">
      <Breadcrumbs current={product.name} parent />
      <article className="product-detail">
        <h1>{product.name}</h1>
        <div className="product-detail__media">
          <img crossOrigin="anonymous" src={product.image} alt={product.imageAlt} width="612" height="612" />
        </div>
        <div className="product-detail__body">
          {product.brand && <p className="product-brand">Марка {product.brand}</p>}
          <p className="page-lead">{product.detailIntro}</p>
          <ProductPrice product={product} />
          <ProductActions product={product} onOrder={onOrder} />
          <section className="product-detail__description"><h2>О товаре</h2><p>{product.detail}</p></section>
        </div>
      </article>
    </div>
  );
}

export function ContactsPage({ onOrder }) {
  return (
    <div className="container page">
      <Breadcrumbs current="Контакты" />
      <h1>Контакты</h1>
      <section className="location" aria-labelledby="location-title">
        <div className="location__info">
          <h2 id="location-title">Как с нами связаться</h2>
          <ContactDetails />
          <div className="contact-panel" id="feedback">
            <h3>Обратная связь</h3>
            <p>Подготовьте вопрос о выборе инструмента, заказе или доставке.</p>
            <div className="contact-panel__actions">
              <button className="button button--primary" type="button" onClick={() => onOrder()}>Открыть форму</button>
              <a className="text-link" href="catalog.html">Выбрать товар</a>
            </div>
          </div>
        </div>
        <ExternalEmbed className="location__map" label="Загрузить карту"
          src={mapWidget} title={`Яндекс Карты — ${address}`} />
      </section>
      <section className="faq" id="faq" aria-labelledby="faq-title">
        <div className="faq__intro">
          <h2 id="faq-title">Вопросы и ответы</h2>
          <p>О выборе инструмента, покупке и гарантийном обслуживании.</p>
          <a className="button button--outline" href="#feedback">Задать вопрос</a>
        </div>
        <div className="faq__groups">
          {faq.map(({ title, questions }) => (
            <div className="faq__group" key={title}>
              <h3>{title}</h3>
              {questions.map(({ question, answer }) => (
                <details className="faq__item" key={question}>
                  <summary>{question}<span className="faq__toggle" aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
