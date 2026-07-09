import { useMemo } from 'react';
import { useProductStore } from '../store/useProductStore.js';
import { getInventoryPriceBounds } from '../utils/price.js';

export const useFilteredProducts = () => {
  const products = useProductStore((state) => state.products);
  const filteredProducts = useProductStore((state) => state.filteredProducts);
  const selectedCategories = useProductStore((state) => state.selectedCategories);
  const priceRange = useProductStore((state) => state.priceRange);
  const rating = useProductStore((state) => state.rating);
  const sortBy = useProductStore((state) => state.sortBy);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const currentPage = useProductStore((state) => state.currentPage);
  const itemsPerPage = useProductStore((state) => state.itemsPerPage);

  const priceBounds = useMemo(() => getInventoryPriceBounds(products), [products]);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const visibleProducts = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, itemsPerPage, safePage]);

  const hasPriceFilter =
    priceRange[0] > priceBounds[0] || priceRange[1] < priceBounds[1];

  const activeFilterCount = useMemo(() => {
    const categoryCount = selectedCategories.length;
    const priceCount = hasPriceFilter ? 1 : 0;
    const ratingCount = rating ? 1 : 0;
    const searchCount = searchQuery.trim() ? 1 : 0;
    const sortCount = sortBy !== 'default' ? 1 : 0;

    return categoryCount + priceCount + ratingCount + searchCount + sortCount;
  }, [hasPriceFilter, rating, searchQuery, selectedCategories.length, sortBy]);

  return {
    products,
    filteredProducts,
    visibleProducts,
    selectedCategories,
    priceRange,
    priceBounds,
    rating,
    sortBy,
    searchQuery,
    currentPage: safePage,
    itemsPerPage,
    totalPages,
    hasPriceFilter,
    activeFilterCount,
    totalProducts: products.length,
    resultCount: filteredProducts.length,
  };
};
