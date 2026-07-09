import { getInventoryPriceBounds } from './price.js';

const normalize = (value) => value.trim().toLowerCase();

export const filterProducts = (products, filters) => {
  const {
    selectedCategories = [],
    priceRange,
    rating,
    searchQuery = '',
  } = filters;

  const [inventoryMin, inventoryMax] = getInventoryPriceBounds(products);
  const effectivePriceRange = priceRange ?? [inventoryMin, inventoryMax];
  const isPriceUntouched =
    effectivePriceRange[0] <= inventoryMin && effectivePriceRange[1] >= inventoryMax;
  const hasNoFilters =
    selectedCategories.length === 0 &&
    isPriceUntouched &&
    !rating &&
    !normalize(searchQuery);

  if (hasNoFilters) {
    return products;
  }

  const categoryFiltered = selectedCategories.length
    ? products.filter((product) => selectedCategories.includes(product.category))
    : products;

  const priceFiltered = isPriceUntouched
    ? categoryFiltered
    : categoryFiltered.filter(
        (product) =>
          product.price >= effectivePriceRange[0] &&
          product.price <= effectivePriceRange[1],
      );

  const ratingFiltered = rating
    ? priceFiltered.filter((product) => product.rating >= Number(rating))
    : priceFiltered;

  const query = normalize(searchQuery);

  if (!query) {
    return ratingFiltered;
  }

  return ratingFiltered.filter((product) => {
    const searchable = [
      product.name,
      product.brand,
      product.category,
      product.description,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(query);
  });
};
