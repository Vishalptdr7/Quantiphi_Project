import { memo } from 'react';
import { FiRotateCcw } from 'react-icons/fi';
import emptyStateIllustration from '../../assets/empty-state.svg';

const EmptyState = ({ onReset }) => (
  <section className="flex min-h-[520px] flex-col items-center justify-center rounded-lg border border-dashed border-base-300 bg-base-100 px-6 py-12 text-center shadow-marketplace-sm">
    <img
      src={emptyStateIllustration}
      alt=""
      className="mb-6 w-full max-w-sm"
      loading="lazy"
    />
    <h2 className="text-2xl font-bold text-base-content">
      No items match your criteria.
    </h2>
    <p className="mt-2 max-w-md text-sm leading-6 text-base-content/65">
      A broader selection is waiting beyond this refined view.
    </p>
    <button
      type="button"
      className="btn btn-primary mt-6 gap-2 rounded-lg"
      onClick={onReset}
    >
      <FiRotateCcw aria-hidden="true" />
      Reset Filters
    </button>
  </section>
);

export default memo(EmptyState);
