import { memo, useCallback, useMemo } from 'react';
import { FiX } from 'react-icons/fi';
import { useFilteredProducts } from '../../hooks/useFilteredProducts';
import { useProductStore } from '../../store/useProductStore';
import { formatCurrency } from '../../utils/price';

const PriceSlider = () => {
  const { priceRange, priceBounds, hasPriceFilter } = useFilteredProducts();
  const setPrice = useProductStore((state) => state.setPrice);
  const clearPrice = useProductStore((state) => state.clearPrice);

  const [minBound, maxBound] = priceBounds;
  const [minPrice, maxPrice] = priceRange;
  const step = useMemo(() => (maxBound - minBound > 10000 ? 500 : 100), [
    maxBound,
    minBound,
  ]);

  const rangePercent = useCallback(
    (value) => {
      if (maxBound === minBound) {
        return 0;
      }

      return ((value - minBound) / (maxBound - minBound)) * 100;
    },
    [maxBound, minBound],
  );

  const handleMinChange = useCallback(
    (event) => {
      const nextMin = Math.min(Number(event.target.value), maxPrice);
      setPrice([nextMin, maxPrice]);
    },
    [maxPrice, setPrice],
  );

  const handleMaxChange = useCallback(
    (event) => {
      const nextMax = Math.max(Number(event.target.value), minPrice);
      setPrice([minPrice, nextMax]);
    },
    [minPrice, setPrice],
  );

  const trackStyle = {
    left: `${rangePercent(minPrice)}%`,
    right: `${100 - rangePercent(maxPrice)}%`,
  };

  return (
    <fieldset className="space-y-4">
      <legend className="sr-only">Price</legend>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold uppercase tracking-wide text-base-content/70">
          Price
        </span>
        {hasPriceFilter ? (
          <button
            type="button"
            className="btn btn-ghost btn-xs gap-1 rounded-lg"
            onClick={clearPrice}
          >
            <FiX aria-hidden="true" />
            Clear
          </button>
        ) : null}
      </div>

      <div className="rounded-lg border border-base-300 bg-base-100 p-3">
        <div className="flex items-center justify-between gap-2 text-sm font-semibold">
          <span>{formatCurrency(minPrice)}</span>
          <span className="text-base-content/35">—</span>
          <span>{formatCurrency(maxPrice)}</span>
        </div>

        <div className="relative mt-5 h-6">
          <div className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-base-300" />
          <div
            className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-primary"
            style={trackStyle}
          />
          <input
            type="range"
            min={minBound}
            max={maxBound}
            step={step}
            value={minPrice}
            onChange={handleMinChange}
            className="price-range-input"
            aria-label="Minimum price"
            style={{ zIndex: minPrice > maxBound - 1000 ? 5 : 3 }}
          />
          <input
            type="range"
            min={minBound}
            max={maxBound}
            step={step}
            value={maxPrice}
            onChange={handleMaxChange}
            className="price-range-input"
            aria-label="Maximum price"
            style={{ zIndex: 4 }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-xs font-medium text-base-content/50">
          <span>{formatCurrency(minBound)}</span>
          <span>{formatCurrency(maxBound)}</span>
        </div>
      </div>
    </fieldset>
  );
};

export default memo(PriceSlider);
