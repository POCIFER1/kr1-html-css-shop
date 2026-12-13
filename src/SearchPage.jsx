import { categories, ProductGrid } from './pages';
import { products } from './products';
import { createSearchMatcher } from './site-search';

const sections = [
  { title: 'Главная', href: 'index.html', description: 'Популярные товары, категории и видео работы дрели.' },
  { title: 'Каталог', href: 'catalog.html', description: 'Ассортимент, фильтры и сравнение цен.' },
  { title: 'Услуги', href: 'services.html', description: 'Консультация, помощь с первым запуском и гарантийным обращением.' },
  { title: 'Программа лояльности', href: 'loyalty.html', description: 'Условия участия и расчёт бонусных баллов.' },
  { title: 'Подбор инструмента по задаче', href: 'index.html#tool-finder', description: 'Рекомендации по виду работы и бюджету.' },
  { title: 'О нас', href: 'about.html', description: 'Информация о магазине и отзывы.' },
  { title: 'Контакты', href: 'contacts.html', description: 'Телефон, почта, адрес и Яндекс Карты.' },
  { title: 'Обратная связь', href: 'contacts.html#feedback', description: 'Форма для вопросов о товаре, заказе или доставке.' },
  { title: 'Вопросы и ответы', href: 'contacts.html#faq', description: 'Информация о заявках, выборе товара и гарантии.' },
  { title: 'Избранное', href: 'favorites.html', description: 'Сохранённые товары.' },
  { title: 'Корзина', href: 'cart.html', description: 'Выбранные товары, количество и итоговая стоимость.' },
  { title: 'Личный кабинет', href: 'account.html', description: 'Профиль и контактные данные.' },
];

export default function SearchPage({ query, onOrder }) {
  const matches = createSearchMatcher(query);
  const categoryResults = categories.slice(1).filter(({ label }) => matches(label));
  const results = products.filter(({ name, brand, category, description, detailIntro, detail }) =>
    matches(name, brand, categories.find(({ value }) => value === category)?.label, description, detailIntro, detail));
  const sectionResults = sections.filter(({ title, description }) => matches(title, description));
  const total = results.length + categoryResults.length + sectionResults.length;

  return (
    <div className="container page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a href="index.html">Главная</a>
        <span aria-current="page">Поиск</span>
      </nav>
      <h1>Поиск по сайту</h1>
      {query && <p className="search-summary">По запросу «{query}» найдено: {total}</p>}
      {!total && (
        <div className="empty-state">
          <h2>{query ? 'Ничего не найдено' : 'Введите поисковый запрос'}</h2>
          <p>Укажите название товара, категорию или раздел сайта в строке поиска.</p>
        </div>
      )}
      {categoryResults.length > 0 && (
        <section className="search-results" aria-labelledby="search-categories">
          <h2 id="search-categories">Категории</h2>
          <ul className="search-links">
            {categoryResults.map(({ value, label }) => (
              <li key={value}><a href={`catalog.html?category=${value}`}>{label}</a></li>
            ))}
          </ul>
        </section>
      )}
      {results.length > 0 && (
        <section className="search-results" aria-labelledby="search-products">
          <h2 id="search-products">Товары</h2>
          <ProductGrid items={results} onOrder={onOrder} />
        </section>
      )}
      {sectionResults.length > 0 && (
        <section className="search-results" aria-labelledby="search-sections">
          <h2 id="search-sections">Разделы сайта</h2>
          <ul className="search-links">
            {sectionResults.map(({ title, href, description }) => (
              <li key={href}><a href={href}>{title}</a><p>{description}</p></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
