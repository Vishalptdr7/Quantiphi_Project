import { memo, useMemo, useState } from 'react';
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiHeart,
  FiImage,
  FiShoppingCart,
  FiStar,
} from 'react-icons/fi';
import { formatCurrency } from '../../utils/price';

const ProductCard = ({ product }) => {
  const [imageFailed, setImageFailed] = useState(false);

  const salePrice = useMemo(() => {
    if (!product.discount) {
      return product.price;
    }

    return Math.round(product.price * (1 - product.discount / 100));
  }, [product.discount, product.price]);

  const stockState = useMemo(() => {
    if (product.stock <= 0) {
      return {
        label: 'Out of stock',
        className: 'text-error',
        icon: FiAlertTriangle,
      };
    }

    if (product.stock <= 15) {
      return {
        label: `Only ${product.stock} left`,
        className: 'text-warning',
        icon: FiAlertTriangle,
      };
    }

    return {
      label: 'In stock',
      className: 'text-success',
      icon: FiCheckCircle,
    };
  }, [product.stock]);

  const StockIcon = stockState.icon;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-base-300 bg-base-100 shadow-marketplace-sm transition duration-200 hover:-translate-y-1 hover:shadow-marketplace">
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-base-200 text-base-content/45">
            <FiImage className="text-4xl" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}

        {product.discount ? (
          <span className="badge badge-accent absolute left-3 top-3 rounded-lg font-bold text-accent-content">
            {product.discount}% off
          </span>
        ) : null}

        <button
          type="button"
          className="btn btn-square btn-sm absolute right-3 top-3 rounded-lg border-base-300 bg-base-100/90 text-base-content backdrop-blur transition hover:bg-primary hover:text-primary-content"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <FiHeart aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-primary">
              {product.category}
            </p>
            <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug">
              {product.name}
            </h3>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-warning/15 px-2 py-1 text-xs font-bold text-warning">
            <FiStar className="fill-current" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-base-content/65">
          {product.description}
        </p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-lg font-black text-base-content">
                {formatCurrency(salePrice)}
              </span>
              {product.discount ? (
                <span className="text-sm font-semibold text-base-content/45 line-through">
                  {formatCurrency(product.price)}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs font-medium text-base-content/55">
              by {product.brand}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className={`mb-3 flex items-center gap-2 text-sm font-semibold ${stockState.className}`}>
            <StockIcon aria-hidden="true" />
            <span>{stockState.label}</span>
          </div>

          <button
            type="button"
            className="btn btn-primary h-11 min-h-11 w-full gap-2 rounded-lg"
            disabled={product.stock <= 0}
            aria-label={`Add ${product.name} to cart`}
          >
            <FiShoppingCart aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default memo(ProductCard);
