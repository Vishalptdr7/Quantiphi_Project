import { memo } from 'react';

const Footer = () => (
  <footer className="border-t border-base-300/80 bg-base-100">
    <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-6 text-sm text-base-content/65 sm:flex-row sm:items-center sm:justify-between lg:px-6">
      <p>MarketLane © 2026</p>
      <p>Support · Returns · Privacy</p>
    </div>
  </footer>
);

export default memo(Footer);
