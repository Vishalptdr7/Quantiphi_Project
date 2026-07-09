import { memo, useCallback } from 'react';
import { FiStar, FiX } from 'react-icons/fi';
import { RATINGS } from '../../constants/ratings';
import { useProductStore } from '../../store/useProductStore';

const RatingFilter = () => {
  const rating = useProductStore((state) => state.rating);
  const setRating = useProductStore((state) => state.setRating);
  const clearRating = useProductStore((state) => state.clearRating);

  const handleChange = useCallback(
    (event) => {
      setRating(Number(event.target.value));
    },
    [setRating],
  );

  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Minimum Rating</legend>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold uppercase tracking-wide text-base-content/70">
          Minimum Rating
        </span>
        {rating ? (
          <button
            type="button"
            className="btn btn-ghost btn-xs gap-1 rounded-lg"
            onClick={clearRating}
          >
            <FiX aria-hidden="true" />
            Clear
          </button>
        ) : null}
      </div>

      <div className="space-y-2">
        {RATINGS.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-base-200/80"
          >
            <input
              type="radio"
              name="rating"
              value={option.value}
              className="radio radio-primary radio-sm"
              checked={Number(rating) === option.value}
              onChange={handleChange}
            />
            <span className="flex items-center gap-1 text-sm font-medium">
              <FiStar className="fill-warning text-warning" aria-hidden="true" />
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default memo(RatingFilter);
