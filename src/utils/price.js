export const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatCurrency = (value) => currencyFormatter.format(value);

export const getInventoryPriceBounds = (products) => {
  if (!products.length) {
    return [0, 0];
  }

  return products.reduce(
    ([min, max], product) => [
      Math.min(min, product.price),
      Math.max(max, product.price),
    ],
    [products[0].price, products[0].price],
  );
};
