import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { phoneLink, phoneNumber } from './contact-details';
import Footer from './Footer';
import { LoyaltyPage, ServicesPage } from './FeaturePages';
import OrderDialog from './OrderDialog';
import { AboutPage, CatalogPage, ContactsPage, HomePage, ProductPage } from './pages';
import { products, tools } from './products';
import { ShopProvider, useShop } from './Shop';
import ShopIcon from './ShopIcon';
import { AccountPage, CartPage, FavoritesPage } from './ShopPages';
import SearchPage from './SearchPage';
import ThemeToggle from './ThemeToggle';
import { readSearchQuery } from './site-search';
import useCardEntrance from './useCardEntrance';
import { logProductSummary } from './product-pricing';
import drillLogo from '../images/brand-drill.svg';
import '../css/style.css';

const page = document.getElementById('root').dataset.page;
const product = tools.find((item) => item.page === page + '.html');
const searchQuery = page === 'search' ? readSearchQuery(window.location.search) : '';

if (product || page === 'index') logProductSummary(product ?? tools[0]);

function Brand() {
  return (
    <a className="brand" href="index.html">
      <img className="brand__mark" src={drillLogo} alt="Золотистый силуэт дрели" width="36" height="36" />
      <span className="brand__text">
        <span>Золотая дрель</span>
        <span className="brand__tagline">Инструменты и техника для дома</span>
      </span>
    </a>
  );
}

function Header({ headerRef }) {
  const { shop } = useShop();
  const links = [
    ['index', 'Главная'], ['catalog', 'Каталог'], ['services', 'Услуги'],
    ['loyalty', 'Лояльность'], ['about', 'О нас'], ['contacts', 'Контакты'],
  ];
  const favorites = products.filter(({ id }) => shop.favorites.includes(id)).length;
  const cart = products.reduce((sum, { id }) => sum + (shop.cart[id] ?? 0), 0);
  const shortcuts = [
    { id: 'favorites', icon: 'heart', label: 'Избранное', count: favorites },
    { id: 'cart', icon: 'cart', label: 'Корзина', count: cart },
    { id: 'account', icon: 'account', label: 'Личный кабинет' },
  ];

  return (
    <header className="site-header" ref={headerRef} tabIndex={-1}>
      <a className="skip-link" href="#main">К содержанию</a>
      <div className="container site-header__inner">
        <Brand />
        <nav className="site-nav" aria-label="Основная навигация">
          {links.map(([id, label]) => (
            <a className={(product || page === 'vacuum-cleaners') && id === 'catalog'
              ? 'site-nav__link site-nav__link--section' : 'site-nav__link'}
              href={id + '.html'} key={id} aria-current={page === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="site-header__tools">
          <div className="site-header__contacts">
            <a className="site-header__phone" href={phoneLink}>{phoneNumber}</a>
            <a className="button button--outline" href="contacts.html#feedback">Связаться</a>
            <ThemeToggle />
          </div>
          <nav className="shop-nav" aria-label="Покупки и профиль">
            {shortcuts.map(({ id, icon, label, count }) => (
              <a href={id + '.html'} key={id} aria-current={page === id ? 'page' : undefined}>
                <ShopIcon name={icon} />
                <span>{label}</span>
                {count > 0 && <span className="shop-nav__count" key={count}>{count}</span>}
              </a>
            ))}
          </nav>
        </div>
        <form className="site-search" role="search" aria-label="Поиск по сайту" action="search.html" method="get">
          <label className="visually-hidden" htmlFor="site-search-query">Поиск по сайту</label>
          <input id="site-search-query" type="search" name="q" maxLength={100} required
            placeholder="Найти товар или раздел" defaultValue={searchQuery} />
          <button className="button button--outline" type="submit">Найти</button>
        </form>
      </div>
    </header>
  );
}

function BackToTop({ headerRef }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY >= 320);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    headerRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  return (
    <button className="button button--primary back-to-top" type="button"
      aria-label="Наверх страницы" onClick={scrollToTop}>
      <span className="back-to-top__icon" aria-hidden="true" />
    </button>
  );
}

function App() {
  const { shop } = useShop();
  const headerRef = useRef(null);
  const mainRef = useRef(null);
  const [order, setOrder] = useState(null);
  const [success, setSuccess] = useState(false);
  useCardEntrance(mainRef);

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  function openOrder(selectedProduct) {
    setSuccess(false);
    setOrder({ product: selectedProduct });
  }

  function openCartOrder(items, total) {
    setSuccess(false);
    setOrder({ items, total });
  }

  function openService(service) {
    setSuccess(false);
    setOrder({ service });
  }

  const pages = {
    index: <HomePage onOrder={openOrder} />,
    catalog: <CatalogPage onOrder={openOrder} />,
    'vacuum-cleaners': <CatalogPage onOrder={openOrder} initialCategory="cleaning" />,
    contacts: <ContactsPage onOrder={openOrder} />,
    services: <ServicesPage onService={openService} />,
    loyalty: <LoyaltyPage />,
    about: <AboutPage />,
    favorites: <FavoritesPage onOrder={openOrder} />,
    cart: <CartPage onCartOrder={openCartOrder} />,
    account: <AccountPage />,
    search: <SearchPage query={searchQuery} onOrder={openOrder} />,
  };

  return (
    <>
      <Header headerRef={headerRef} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        {product ? <ProductPage product={product} onOrder={openOrder} /> : pages[page]}
      </main>
      <Footer brand={<Brand />} />
      <BackToTop headerRef={headerRef} />
      <div className="status-region" role="status">
        {success && <div className="success-message">
          <span>Заявка проверена. Данные остались в браузере.</span>
          <button type="button" className="icon-button" aria-label="Скрыть сообщение" onClick={() => setSuccess(false)}>×</button>
        </div>}
      </div>
      {order && <OrderDialog order={order} profile={shop.profile}
        onClose={() => setOrder(null)} onSuccess={() => setSuccess(true)} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<ShopProvider><App /></ShopProvider>);
