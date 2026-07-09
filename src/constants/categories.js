export const CATEGORIES = [
  'Electronics',
  'Footwear',
  'Fashion',
  'Accessories',
  'Books',
  'Gaming',
  'Furniture',
];

export const CATEGORY_LABELS = CATEGORIES.reduce(
  (labels, category) => ({
    ...labels,
    [category]: category,
  }),
  {},
);
