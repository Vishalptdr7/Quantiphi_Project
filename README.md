# E-Commerce Product Multi-Filter Sidebar

Production-style React marketplace catalog with instant multi-filtering, sorting, search, active chips, dark mode, mobile drawer filters, pagination, loading skeletons, and a mock REST API architecture.

## 1. Folder Structure

```txt
src/
  api/
    productApi.js
  assets/
    empty-state.svg
  components/
    Layout/
      EmptyState.jsx
      Footer.jsx
      Navbar.jsx
    Product/
      Pagination.jsx
      ProductCard.jsx
      ProductGrid.jsx
    Sidebar/
      ActiveFilterChips.jsx
      CategoryFilter.jsx
      FilterSidebar.jsx
      PriceSlider.jsx
      RatingFilter.jsx
      SortDropdown.jsx
  constants/
    categories.js
    ratings.js
    sortOptions.js
  hooks/
    useFilteredProducts.js
  mock/
    products.js
  pages/
    Home.jsx
  store/
    useProductStore.js
  utils/
    filterProducts.js
    price.js
    sortProducts.js
  App.jsx
  index.css
  main.jsx
server/
  index.js
```

## 2. Install Commands

```bash
npm install
npm run dev
```

Optional mock API:

```bash
npm run api
```

To hydrate products from the API, copy `.env.example` to `.env` and set:

```env
VITE_USE_API=true
VITE_API_BASE_URL=http://localhost:5174/api
```

## 3. Tailwind Configuration

Tailwind CSS and DaisyUI are configured in `tailwind.config.js`. The app uses two DaisyUI themes:

- `market` for light mode
- `nightmarket` for dark mode

Custom shadows and a glass sidebar utility are defined for the marketplace visual system.

## 4. Zustand Store

`src/store/useProductStore.js` owns:

- `products`
- `filteredProducts`
- `selectedCategories`
- `priceRange`
- `rating`
- `sortBy`
- `searchQuery`
- pagination state
- actions such as `setCategory`, `toggleCategory`, `setPrice`, `setRating`, `setSort`, and `resetFilters`

The original inventory remains the source of truth. Every setter runs the same derivation path:

```txt
products -> filterProducts(products, filters) -> sortProducts(filtered, sortBy)
```

## 5. Mock Data

`src/mock/products.js` generates 70 realistic products across Electronics, Footwear, Fashion, Accessories, Books, Gaming, and Furniture. Each product includes:

`id`, `name`, `image`, `category`, `price`, `rating`, `description`, `stock`, `discount`, `brand`, and `createdAt`.

## 6. Utility Functions

- `filterProducts(products, filters)` applies category, price, rating, and search filtering.
- `sortProducts(products, sortBy)` sorts only after filtering.
- `price.js` centralizes INR formatting and inventory price bounds.

## 7. Components

The UI is separated by domain:

- Sidebar filters
- Product cards/grid/pagination
- Layout components
- Empty state

Components use `React.memo`, focused props, and shared store selectors to limit unnecessary rendering.

## 8. Hooks

`useFilteredProducts` exposes derived catalog metadata:

- visible paginated products
- active filter count
- price bounds
- total result count
- pagination metadata

## 9. Pages

`Home.jsx` composes the production browsing experience:

- sticky desktop sidebar
- animated mobile drawer
- sticky sort/result bar
- active filter chips
- product grid
- pagination

## 10. Styling

The app uses Tailwind CSS, DaisyUI controls, glassmorphism sidebar styling, soft shadows, responsive spacing, and marketplace-focused typography.

## 11. Responsive Design

The grid adapts across viewport sizes:

- mobile: 1 column
- tablet: 2 columns
- laptop: 3 columns
- large desktop: 4 columns

The sidebar is sticky on desktop and becomes a slide drawer on mobile.

## 12. Animations

Framer Motion powers:

- product fade/position transitions
- mobile sidebar slide animation
- overlay fade

Cards and buttons include native hover transitions.

## 13. Performance Optimization

Filtering is centralized, pure, and efficient for large arrays. Sorting copies the filtered array before sorting. The page uses:

- `useMemo`
- `useCallback`
- `React.memo`
- lazy-loaded route page
- paginated rendering
- lazy-loaded images

## 14. Final Testing

Run:

```bash
npm run build
```

The project is ready for local development with Vite and can optionally run the Express mock API in a second terminal.
