import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiFilter } from 'react-icons/fi';
import { fetchProducts } from '../api/productApi';
import Footer from '../components/Layout/Footer';
import Navbar from '../components/Layout/Navbar';
import Pagination from '../components/Product/Pagination';
import ProductGrid from '../components/Product/ProductGrid';
import ActiveFilterChips from '../components/Sidebar/ActiveFilterChips';
import FilterSidebar from '../components/Sidebar/FilterSidebar';
import SortDropdown from '../components/Sidebar/SortDropdown';
import { useFilteredProducts } from '../hooks/useFilteredProducts';
import { useProductStore } from '../store/useProductStore';

const MotionButton = motion.button;
const MotionDiv = motion.div;

const Home = () => {
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const hydrateProducts = useProductStore((state) => state.hydrateProducts);
  const resetFilters = useProductStore((state) => state.resetFilters);

  const {
    visibleProducts,
    currentPage,
    totalPages,
    resultCount,
    totalProducts,
    activeFilterCount,
  } = useFilteredProducts();

  const openFilters = useCallback(() => {
    setIsFilterDrawerOpen(true);
  }, []);

  const closeFilters = useCallback(() => {
    setIsFilterDrawerOpen(false);
  }, []);

  useEffect(() => {
    let isMounted = true;
    let loadingTimer;

    const loadProducts = async () => {
      setIsLoading(true);

      if (import.meta.env.VITE_USE_API === 'true') {
        try {
          const products = await fetchProducts();
          if (isMounted) {
            hydrateProducts(products);
          }
        } catch {
          // The local mock inventory remains the fallback when the API is offline.
        }
      }

      loadingTimer = window.setTimeout(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      }, 360);
    };

    loadProducts();

    return () => {
      isMounted = false;
      window.clearTimeout(loadingTimer);
    };
  }, [hydrateProducts]);

  useEffect(() => {
    if (!isFilterDrawerOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeFilters();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [closeFilters, isFilterDrawerOpen]);

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Navbar onOpenFilters={openFilters} />

      <main className="mx-auto max-w-[1600px] px-4 py-5 lg:px-6 lg:py-6">
        <div className="grid min-w-0 gap-5 lg:grid-cols-[19.5rem_minmax(0,1fr)] xl:grid-cols-[20.5rem_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>

          <section className="min-w-0 space-y-5" aria-label="Product results">
            <div className="sticky top-[116px] z-30 rounded-lg border border-base-300 bg-base-100/95 p-4 shadow-marketplace-sm backdrop-blur lg:top-[76px]">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-base-content/65">
                    {resultCount} of {totalProducts} products
                  </p>
                  <h1 className="mt-1 text-xl font-black tracking-normal sm:text-2xl">
                    E-Commerce Product Multi-Filter Sidebar
                  </h1>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between xl:justify-end">
                  <button
                    type="button"
                    className="btn btn-outline h-11 min-h-11 gap-2 rounded-lg lg:hidden"
                    onClick={openFilters}
                  >
                    <FiFilter aria-hidden="true" />
                    Filters
                    {activeFilterCount ? (
                      <span className="badge badge-primary badge-sm">
                        {activeFilterCount}
                      </span>
                    ) : null}
                  </button>
                  <SortDropdown />
                </div>
              </div>

              <div className="mt-4">
                <ActiveFilterChips />
              </div>
            </div>

            <ProductGrid
              products={visibleProducts}
              isLoading={isLoading}
              onReset={resetFilters}
            />

            {!isLoading && resultCount > 0 ? (
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            ) : null}
          </section>
        </div>
      </main>

      <Footer />

      <AnimatePresence>
        {isFilterDrawerOpen ? (
          <>
            <MotionButton
              type="button"
              className="fixed inset-0 z-50 bg-neutral/50 backdrop-blur-sm lg:hidden"
              aria-label="Close product filters"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeFilters}
            />
            <MotionDiv
              className="fixed inset-y-0 left-0 z-50 w-[min(88vw,22rem)] p-3 lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            >
              <FilterSidebar isMobile onClose={closeFilters} />
            </MotionDiv>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default Home;
