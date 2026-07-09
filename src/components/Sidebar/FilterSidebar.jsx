import { memo } from 'react';
import { FiSliders, FiX } from 'react-icons/fi';
import { useFilteredProducts } from '../../hooks/useFilteredProducts';
import { useProductStore } from '../../store/useProductStore';
import ActiveFilterChips from './ActiveFilterChips';
import CategoryFilter from './CategoryFilter';
import PriceSlider from './PriceSlider';
import RatingFilter from './RatingFilter';

const FilterSidebar = ({ isMobile = false, onClose }) => {
  const { activeFilterCount } = useFilteredProducts();
  const resetFilters = useProductStore((state) => state.resetFilters);

  return (
    <aside
      className={[
        'glass-panel rounded-lg shadow-marketplace',
        isMobile
          ? 'h-full overflow-y-auto p-4'
          : 'sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto p-5',
      ].join(' ')}
      aria-labelledby="filters-title"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 id="filters-title" className="flex items-center gap-2 text-lg font-bold">
            <FiSliders aria-hidden="true" />
            Filters
          </h2>
          <p className="mt-1 text-sm text-base-content/60">
            {activeFilterCount} active
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 ? (
            <button
              type="button"
              className="btn btn-outline btn-sm rounded-lg"
              onClick={resetFilters}
            >
              Reset
            </button>
          ) : null}
          {isMobile ? (
            <button
              type="button"
              className="btn btn-square btn-ghost btn-sm"
              aria-label="Close product filters"
              onClick={onClose}
            >
              <FiX aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mb-5">
        <ActiveFilterChips />
      </div>

      <div className="space-y-7">
        <CategoryFilter />
        <PriceSlider />
        <RatingFilter />
      </div>
    </aside>
  );
};

export default memo(FilterSidebar);
