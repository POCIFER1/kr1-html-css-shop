import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from './products';
import { formatPrice } from './product-pricing';
import { useShop } from './Shop';
import { maxQuantity } from './shop-state';
import { estimateLoyalty, welcomePoints } from './loyalty';

function ShopPage({ title, children }) {
  return (
    <div className="container page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a href="index.html">Главная</a>
        <span aria-current="page">{title}</span>
      </nav>
      <h1>{title}</h1>
      {children}
    </div>
  );
}

function EmptySelection({ children }) {
  return (
    <div className="shop-panel shop-empty">
      <p>{children}</p>
      <a className="button button--primary" href="catalog.html">Смотреть каталог</a>
    </div>
  );
}

export function FavoritesPage({ onOrder }) {
  const { shop } = useShop();
  const saved = products.filter(({ id }) => shop.favorites.includes(id));

  return (
    <ShopPage title="Избранное">
      {saved.length ? <div className="products-grid">
        {saved.map((product) => <ProductCard key={product.id} product={product} onOrder={onOrder} Heading="h2" />)}
      </div> : <EmptySelection>Сохраните товары с помощью значка сердца.</EmptySelection>}
    </ShopPage>
  );
}

export function CartPage({ onCartOrder }) {
  const { shop, update } = useShop();
  const items = products.filter(({ id }) => shop.cart[id])
    .map((product) => ({ product, quantity: shop.cart[product.id] }));
  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const loyalty = estimateLoyalty(total);

  return (
    <ShopPage title="Корзина">
      {items.length ? (
        <div className="shop-cart">
          <ul className="shop-cart__list">
            {items.map(({ product, quantity }) => (
              <li className="shop-cart__row" key={product.id}>
                <img crossOrigin="anonymous" src={product.smallImage ?? product.image}
                  alt={product.imageAlt} width="80" height="80" loading="lazy" />
                <div className="shop-cart__item">
                  <h2>{product.page ? <a href={product.page}>{product.name}</a> : product.name}</h2>
                  <p>{formatPrice(product.price)} за шт.</p>
                  <button className="text-link" type="button" aria-label={`Удалить: ${product.name}`}
                    onClick={() => update({ type: 'remove', id: product.id })}>Удалить</button>
                </div>
                <div className="shop-quantity" role="group" aria-label={`Количество: ${product.name}`}>
                  <button type="button" aria-label={`Уменьшить количество: ${product.name}`} disabled={quantity === 1}
                    onClick={() => update({ type: 'quantity', id: product.id, delta: -1 })}>−</button>
                  <span>{quantity}</span>
                  <button type="button" aria-label={`Увеличить количество: ${product.name}`} disabled={quantity >= maxQuantity}
                    onClick={() => update({ type: 'quantity', id: product.id, delta: 1 })}>+</button>
                </div>
                <strong className="shop-cart__subtotal">{formatPrice(product.price * quantity)}</strong>
              </li>
            ))}
          </ul>
          <aside className="shop-panel shop-cart__summary">
            <h2>Итого</h2>
            <p className="shop-cart__total" aria-live="polite">{formatPrice(total)}</p>
            {shop.loyaltyMember && (
              <p aria-live="polite">По демопрограмме можно списать {loyalty.redemption} баллов и получить {loyalty.earned} баллов.</p>
            )}
            <a className="text-link" href="loyalty.html">Программа лояльности</a>
            <button type="button" className="button button--primary"
              onClick={() => onCartOrder(items, total)}>Подготовить заявку</button>
            <a className="text-link" href="catalog.html">Продолжить покупки</a>
          </aside>
        </div>
      ) : <EmptySelection>В корзине пока нет товаров.</EmptySelection>}
    </ShopPage>
  );
}

export function AccountPage() {
  const { shop, update } = useShop();
  const [status, setStatus] = useState('');

  function saveProfile(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const profile = { name: form.get('name').trim(), email: form.get('email').trim() };
    const saved = update({ type: 'profile', profile });
    setStatus(saved ? 'Профиль сохранён.' : 'Браузер не разрешил сохранить профиль.');
  }

  return (
    <ShopPage title="Личный кабинет">
      {shop.profile.name && <p className="page-lead">{shop.profile.name}</p>}
      <div className="shop-account">
        <section className="shop-panel">
          <h2>Контактные данные</h2>
          <p>Имя и почта подставляются в заявку и хранятся в этом браузере.</p>
          <form className="shop-profile-form" onSubmit={saveProfile} onChange={() => setStatus('')}>
            <label htmlFor="profile-name">Имя</label>
            <input id="profile-name" name="name" autoComplete="given-name" maxLength={100} defaultValue={shop.profile.name} />
            <label htmlFor="profile-email">Электронная почта</label>
            <input id="profile-email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={shop.profile.email} />
            <button type="submit" className="button button--primary">Сохранить</button>
            <p className="shop-profile-status" role="status">{status}</p>
          </form>
        </section>
        <nav className="shop-panel shop-account__links" aria-label="Мои покупки">
          <h2>Мои покупки</h2>
          <a className="text-link" href="favorites.html">Избранное</a>
          <a className="text-link" href="cart.html">Корзина</a>
          <a className="text-link" href="loyalty.html">Программа лояльности</a>
          {shop.loyaltyMember && <p>Демобаланс: {welcomePoints} баллов</p>}
        </nav>
      </div>
    </ShopPage>
  );
}
