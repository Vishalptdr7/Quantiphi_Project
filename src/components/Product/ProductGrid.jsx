import { memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EmptyState from '../Layout/EmptyState';
import ProductCard from './ProductCard';

const MotionDiv = motion.div;

const ProductSkeleton = () => (
  <div className="overflow-hidden rounded-lg border border-base-300 bg-base-100 shadow-marketplace-sm">
    <div className="skeleton aspect-[4/3] w-full rounded-none" />
    <div className="space-y-3 p-4">
      <div className="skeleton h-4 w-24" />
      <div className="skeleton h-5 w-4/5" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-2/3" />
      <div className="flex items-center justify-between pt-3">
        <div className="skeleton h-7 w-24" />
        <div className="skeleton h-6 w-16" />
      </div>
      <div className="skeleton h-11 w-full" />
    </div>
  </div>
);

const ProductGrid = ({ products, isLoading, onReset }) => {
  if (isLoading) {
    return (
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 12 }, (_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <MotionDiv
      layout
      className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
    >
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <MotionDiv
            layout
            key={product.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <ProductCard product={product} />
          </MotionDiv>
        ))}
      </AnimatePresence>
    </MotionDiv>
  );
};

export default memo(ProductGrid);
