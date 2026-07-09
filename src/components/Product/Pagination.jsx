import { memo, useMemo } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useProductStore } from '../../store/useProductStore';

const Pagination = ({ currentPage, totalPages }) => {
  const setPage = useProductStore((state) => state.setPage);

  const pages = useMemo(() => {
    const visiblePages = new Set([1, totalPages, currentPage]);

    if (currentPage > 1) {
      visiblePages.add(currentPage - 1);
    }

    if (currentPage < totalPages) {
      visiblePages.add(currentPage + 1);
    }

    return [...visiblePages].sort((a, b) => a - b);
  }, [currentPage, totalPages]);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-2 pt-6"
      aria-label="Product pagination"
    >
      <button
        type="button"
        className="btn btn-outline btn-sm rounded-lg"
        disabled={currentPage === 1}
        onClick={() => setPage(currentPage - 1)}
      >
        <FiChevronLeft aria-hidden="true" />
        Prev
      </button>

      {pages.map((page, index) => {
        const previousPage = pages[index - 1];
        const showGap = previousPage && page - previousPage > 1;

        return (
          <span key={page} className="flex items-center gap-2">
            {showGap ? <span className="px-1 text-base-content/45">...</span> : null}
            <button
              type="button"
              className={[
                'btn btn-sm rounded-lg',
                page === currentPage ? 'btn-primary' : 'btn-ghost',
              ].join(' ')}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => setPage(page)}
            >
              {page}
            </button>
          </span>
        );
      })}

      <button
        type="button"
        className="btn btn-outline btn-sm rounded-lg"
        disabled={currentPage === totalPages}
        onClick={() => setPage(currentPage + 1)}
      >
        Next
        <FiChevronRight aria-hidden="true" />
      </button>
    </nav>
  );
};

export default memo(Pagination);
