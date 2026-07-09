import { create } from 'zustand';
import { products as inventory } from '../mock/products.js';
import { filterProducts } from '../utils/filterProducts.js';
import { getInventoryPriceBounds } from '../utils/price.js';
import { sortProducts } from '../utils/sortProducts.js';

const initialPriceRange = getInventoryPriceBounds(inventory);

const initialFilters = {
  selectedCategories: [],
  priceRange: initialPriceRange,
  rating: '',
  sortBy: 'default',
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 12,
};

const deriveProducts = (state) =>
  sortProducts(filterProducts(state.products, state), state.sortBy);

const withDerivedProducts = (state, patch, options = { resetPage: true }) => {
  const nextState = {
    ...state,
    ...patch,
    currentPage: options.resetPage ? 1 : patch.currentPage ?? state.currentPage,
  };

  return {
    ...patch,
    currentPage: nextState.currentPage,
    filteredProducts: deriveProducts(nextState),
  };
};

export const useProductStore = create((set, get) => ({
  products: inventory,
  filteredProducts: inventory,
  ...initialFilters,

  hydrateProducts: (products) =>
    set((state) => {
      const priceRange = getInventoryPriceBounds(products);

      return withDerivedProducts(state, {
        products,
        priceRange,
        selectedCategories: [],
        rating: '',
        sortBy: 'default',
        searchQuery: '',
      });
    }),

  setCategory: (categoryOrCategories) =>
    set((state) => {
      const selectedCategories = Array.isArray(categoryOrCategories)
        ? categoryOrCategories
        : categoryOrCategories
          ? [categoryOrCategories]
          : [];

      return withDerivedProducts(state, { selectedCategories });
    }),

  toggleCategory: (category) =>
    set((state) => {
      const selectedCategories = state.selectedCategories.includes(category)
        ? state.selectedCategories.filter((item) => item !== category)
        : [...state.selectedCategories, category];

      return withDerivedProducts(state, { selectedCategories });
    }),

  clearCategory: (category) =>
    set((state) => {
      const selectedCategories = state.selectedCategories.filter(
        (item) => item !== category,
      );

      return withDerivedProducts(state, { selectedCategories });
    }),

  setPrice: (priceRange) =>
    set((state) => withDerivedProducts(state, { priceRange })),

  clearPrice: () =>
    set((state) =>
      withDerivedProducts(state, {
        priceRange: getInventoryPriceBounds(state.products),
      }),
    ),

  setRating: (rating) =>
    set((state) => withDerivedProducts(state, { rating })),

  clearRating: () =>
    set((state) => withDerivedProducts(state, { rating: '' })),

  setSort: (sortBy) =>
    set((state) => withDerivedProducts(state, { sortBy }, { resetPage: false })),

  clearSort: () =>
    set((state) =>
      withDerivedProducts(state, { sortBy: 'default' }, { resetPage: false }),
    ),

  setSearch: (searchQuery) =>
    set((state) => withDerivedProducts(state, { searchQuery })),

  clearSearch: () =>
    set((state) => withDerivedProducts(state, { searchQuery: '' })),

  setPage: (currentPage) => set({ currentPage }),

  setItemsPerPage: (itemsPerPage) =>
    set((state) => withDerivedProducts(state, { itemsPerPage })),

  resetFilters: () =>
    set((state) =>
      withDerivedProducts(state, {
        selectedCategories: [],
        priceRange: getInventoryPriceBounds(state.products),
        rating: '',
        sortBy: 'default',
        searchQuery: '',
      }),
    ),

  refreshFilteredProducts: () =>
    set((state) => ({
      filteredProducts: deriveProducts(get()),
      currentPage: Math.min(
        state.currentPage,
        Math.max(1, Math.ceil(deriveProducts(get()).length / state.itemsPerPage)),
      ),
    })),
}));
