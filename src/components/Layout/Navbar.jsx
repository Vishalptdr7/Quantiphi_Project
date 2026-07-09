import { memo, useCallback, useEffect, useState } from 'react';
import {
  FiFilter,
  FiMoon,
  FiSearch,
  FiShoppingBag,
  FiSun,
} from 'react-icons/fi';
import { useProductStore } from '../../store/useProductStore';

const Navbar = ({ onOpenFilters }) => {
  const searchQuery = useProductStore((state) => state.searchQuery);
  const setSearch = useProductStore((state) => state.setSearch);
  const [theme, setTheme] = useState('market');

  useEffect(() => {
    const savedTheme = localStorage.getItem('marketplace-theme') ?? 'market';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handleThemeToggle = useCallback(() => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === 'market' ? 'nightmarket' : 'market';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('marketplace-theme', nextTheme);
      return nextTheme;
    });
  }, []);

  const handleSearch = useCallback(
    (event) => {
      setSearch(event.target.value);
    },
    [setSearch],
  );

  return (
    <header className="sticky top-0 z-40 border-b border-base-300/80 bg-base-100/88 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-[1600px] flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:px-6"
        aria-label="Primary navigation"
      >
        <div className="flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-3" aria-label="Marketplace home">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-content shadow-marketplace-sm">
              <FiShoppingBag aria-hidden="true" />
            </span>
            <span>
              <span className="block text-base font-bold leading-tight">
                MarketLane
              </span>
              <span className="block text-xs font-medium text-base-content/60">
                Curated essentials
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              className="btn btn-square btn-ghost"
              aria-label="Open product filters"
              onClick={onOpenFilters}
            >
              <FiFilter aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-square btn-ghost"
              aria-label="Toggle dark mode"
              aria-pressed={theme === 'nightmarket'}
              onClick={handleThemeToggle}
            >
              {theme === 'nightmarket' ? (
                <FiSun aria-hidden="true" />
              ) : (
                <FiMoon aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="relative min-w-0 flex-1 lg:ml-8">
          <FiSearch
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/45"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={handleSearch}
            className="input input-bordered h-12 w-full rounded-lg bg-base-100 pl-11 text-sm shadow-sm"
            placeholder="Search products, brands, categories"
            aria-label="Search products"
          />
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="btn btn-ghost gap-2 rounded-lg"
            aria-label="Toggle dark mode"
            aria-pressed={theme === 'nightmarket'}
            onClick={handleThemeToggle}
          >
            {theme === 'nightmarket' ? (
              <FiSun aria-hidden="true" />
            ) : (
              <FiMoon aria-hidden="true" />
            )}
            <span>{theme === 'nightmarket' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default memo(Navbar);
