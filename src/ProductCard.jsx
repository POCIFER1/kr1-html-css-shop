import { calculateDiscount, formatPrice } from './product-pricing';
import ProductActions from './ProductActions';

const cardImageSizes = '(max-width: 448px) calc(100vw - 3.5rem), (max-width: 672px) calc(50vw - 3rem), (max-width: 896px) calc(50vw - 3.5rem), (max-width: 1328px) calc(33vw - 4.5rem), 23.5rem';

export function ProductPrice({ product }) {
  const { amount } = calculateDiscount(product);

  return (
    <div className="product-price">
      <strong>{formatPrice(product.price)}</strong>
      {amount > 0 && <del><span className="visually-hidden">Прежняя цена </span>{formatPrice(product.oldPrice)}</del>}
    </div>
  );
}

export default function ProductCard({ product, onOrder, Heading }) {
  const heading = (
    <>
      <div className="product-card__media">
        <img crossOrigin="anonymous" src={product.image} alt={product.imageAlt} loading="lazy" width="720" height="720"
          srcSet={product.smallImage ? `${product.smallImage} 360w, ${product.image} 720w` : undefined}
          sizes={product.smallImage ? cardImageSizes : undefined} />
      </div>
      <Heading className="product-card__title">{product.name}</Heading>
    </>
  );

  return (
    <article className="product-card">
      {product.page ? <a className="product-card__heading" href={product.page}>{heading}</a> : heading}
      <div className="product-card__body">
        {product.brand && <span className="product-brand">{product.brand}</span>}
        <p>{product.description}</p>
        <ProductPrice product={product} />
        <ProductActions product={product} onOrder={onOrder} />
      </div>
    </article>
  );
}
