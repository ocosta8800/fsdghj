import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="sticky top-0 z-20">
      <div className="bg-brand-charcoal h-2"></div>
      <header className="bg-white px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="mx-auto max-w-screen-2xl">
          <div className="flex items-center justify-end h-20">
            <div className="font-bold text-lg tracking-widest">
              MARRIOTT <span className="font-light">BONVOY™</span>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;