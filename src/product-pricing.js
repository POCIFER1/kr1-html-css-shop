const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function calculateDiscount({ price, oldPrice }) {
  if (!(oldPrice > price && price >= 0)) {
    return { amount: 0, percent: 0 };
  }

  const amount = oldPrice - price;
  return { amount, percent: Math.round(amount / oldPrice * 100) };
}

export function getProductStatus({ acceptsOrders }) {
  return acceptsOrders ? 'Доступен для заявки' : 'Заявки закрыты';
}

export function describeProduct(product) {
  return `${product.name} — ${formatPrice(product.price)}. ${getProductStatus(product)}.`;
}

export function logProductSummary(product) {
  const discount = calculateDiscount(product);
  console.info('Карточка товара', {
    товар: product.name,
    цена: formatPrice(product.price),
    скидка: discount.amount > 0 ? `${formatPrice(discount.amount)} (${discount.percent}%)` : 'Без скидки',
    статус: getProductStatus(product),
    описание: describeProduct(product),
  });
}
