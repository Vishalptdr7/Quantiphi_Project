export const sortProducts = (products, sortBy = 'default') => {
  const sortableProducts = [...products];

  switch (sortBy) {
    case 'price-asc':
      return sortableProducts.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sortableProducts.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return sortableProducts.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sortableProducts.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
    case 'default':
    default:
      return sortableProducts;
  }
};
