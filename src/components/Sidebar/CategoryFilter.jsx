import { memo, useCallback, useMemo } from 'react';
import { FiX } from 'react-icons/fi';
import { CATEGORIES } from '../../constants/categories';
import { useProductStore } from '../../store/useProductStore';

const CategoryFilter = () => {
  const products = useProductStore((state) => state.products);
  const selectedCategories = useProductStore((state) => state.selectedCategories);
  const toggleCategory = useProductStore((state) => state.toggleCategory);
  const setCategory = useProductStore((state) => state.setCategory);

  const categoryCounts = useMemo(
    () =>
      products.reduce((counts, product) => {
        counts[product.category] = (counts[product.category] ?? 0) + 1;
        return counts;
      }, {}),
    [products],
  );

  const handleToggle = useCallback(
    (category) => {
      toggleCategory(category);
    },
    [toggleCategory],
  );

  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Category</legend>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold uppercase tracking-wide text-base-content/70">
          Category
        </span>
        {selectedCategories.length > 0 ? (
          <button
            type="button"
            className="btn btn-ghost btn-xs gap-1 rounded-lg"
            onClick={() => setCategory([])}
          >
            <FiX aria-hidden="true" />
            Clear
          </button>
        ) : null}
      </div>

      <div className="space-y-2">
        {CATEGORIES.map((category) => {
          const id = `category-${category.toLowerCase()}`;
          const checked = selectedCategories.includes(category);

          return (
            <label
              key={category}
              htmlFor={id}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 transition hover:bg-base-200/80"
            >
              <span className="flex min-w-0 items-center gap-3">
                <input
                  id={id}
                  type="checkbox"
                  className="checkbox checkbox-primary checkbox-sm"
                  checked={checked}
                  onChange={() => handleToggle(category)}
                />
                <span className="truncate text-sm font-medium">{category}</span>
              </span>
              <span className="badge badge-ghost badge-sm shrink-0">
                {categoryCounts[category] ?? 0}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};

export default memo(CategoryFilter);
