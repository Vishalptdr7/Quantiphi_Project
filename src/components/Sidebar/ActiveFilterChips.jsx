import { memo, useMemo } from 'react';
import { FiX } from 'react-icons/fi';
import { SORT_OPTIONS } from '../../constants/sortOptions';
import { useFilteredProducts } from '../../hooks/useFilteredProducts';
import { useProductStore } from '../../store/useProductStore';
import { formatCurrency } from '../../utils/price';

const ActiveFilterChips = () => {
  const {
    selectedCategories,
    priceRange,
    hasPriceFilter,
    rating,
    sortBy,
    searchQuery,
  } = useFilteredProducts();
  const clearCategory = useProductStore((state) => state.clearCategory);
  const clearPrice = useProductStore((state) => state.clearPrice);
  const clearRating = useProductStore((state) => state.clearRating);
  const clearSort = useProductStore((state) => state.clearSort);
  const clearSearch = useProductStore((state) => state.clearSearch);

  const sortLabel = useMemo(
    () => SORT_OPTIONS.find((option) => option.value === sortBy)?.label,
    [sortBy],
  );

  const chips = [
    ...selectedCategories.map((category) => ({
      id: `category-${category}`,
      label: category,
      onRemove: () => clearCategory(category),
    })),
    hasPriceFilter
      ? {
          id: 'price',
          label: `${formatCurrency(priceRange[0])} — ${formatCurrency(priceRange[1])}`,
          onRemove: clearPrice,
        }
      : null,
    rating
      ? {
          id: 'rating',
          label: `${rating}+ rating`,
          onRemove: clearRating,
        }
      : null,
    searchQuery.trim()
      ? {
          id: 'search',
          label: `Search: ${searchQuery.trim()}`,
          onRemove: clearSearch,
        }
      : null,
    sortBy !== 'default'
      ? {
          id: 'sort',
          label: sortLabel,
          onRemove: clearSort,
        }
      : null,
  ].filter(Boolean);

  if (!chips.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <span
          key={chip.id}
          className="badge badge-lg gap-2 rounded-lg border-base-300 bg-base-100 px-3 py-3 text-xs font-semibold shadow-sm"
        >
          <span className="max-w-[14rem] truncate">{chip.label}</span>
          <button
            type="button"
            className="grid h-5 w-5 place-items-center rounded-full transition hover:bg-base-300"
            aria-label={`Remove ${chip.label}`}
            onClick={chip.onRemove}
          >
            <FiX aria-hidden="true" />
          </button>
        </span>
      ))}
    </div>
  );
};

export default memo(ActiveFilterChips);
