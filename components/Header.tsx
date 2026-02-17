
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-orange-600 text-white py-8 px-4 text-center shadow-lg relative overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-4xl md:text-5xl font-serif mb-2 drop-shadow-md">
          Ma Ke Hath Ka Swad
        </h1>
        <p className="text-lg md:text-xl font-light opacity-90 italic">
          Ghar jaisa khana, AI ki mamta ke saath
        </p>
      </div>
      {/* Decorative pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="10" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>
    </header>
  );
};

export default Header;
