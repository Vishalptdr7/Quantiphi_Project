import { memo, useCallback } from 'react';
import { SORT_OPTIONS } from '../../constants/sortOptions';
import { useProductStore } from '../../store/useProductStore';

const SortDropdown = () => {
  const sortBy = useProductStore((state) => state.sortBy);
  const setSort = useProductStore((state) => state.setSort);

  const handleChange = useCallback(
    (event) => {
      setSort(event.target.value);
    },
    [setSort],
  );

  return (
    <label className="form-control w-full sm:w-56">
      <span className="label py-0 pb-1">
        <span className="label-text text-xs font-bold uppercase tracking-wide text-base-content/60">
          Sort
        </span>
      </span>
      <select
        className="select select-bordered h-11 min-h-11 rounded-lg text-sm"
        value={sortBy}
        onChange={handleChange}
        aria-label="Sort products"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default memo(SortDropdown);
