import { useState } from 'react';
import { useShop } from './Shop';
import ShopIcon from './ShopIcon';
import { maxQuantity } from './shop-state';

export default function ProductActions({ product, onOrder }) {
  const { shop, update } = useShop();
  const [notice, setNotice] = useState('');
  const saved = shop.favorites.includes(product.id);
  const quantity = shop.cart[product.id] ?? 0;

  function addToCart() {
    update({ type: 'quantity', id: product.id, delta: 1 });
    setNotice(`${product.name}: добавлено в корзину, ${quantity + 1} шт.`);
  }

  return (
    <div className="shop-product-actions">
      <button className="button button--primary" type="button" disabled={quantity >= maxQuantity}
        aria-label={`В корзину: ${product.name}`} onClick={addToCart}>
        {quantity >= maxQuantity ? 'Лимит в корзине' : 'В корзину'}
      </button>
      <div className="shop-product-actions__secondary">
        <button className="button button--outline" type="button" aria-label={`Заказать: ${product.name}`}
          onClick={() => onOrder(product)}>Заказать</button>
        <button className="button button--outline shop-favorite" type="button" aria-pressed={saved}
          aria-label={`Избранное: ${product.name}`} onClick={() => update({ type: 'favorite', id: product.id })}>
          <ShopIcon name="heart" />
        </button>
      </div>
      <span className="visually-hidden" role="status">{notice}</span>
    </div>
  );
}
