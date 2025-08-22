import React from 'react';

const Header: React.FC = () => (
  <header className="text-center mb-8">
    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
      <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 animate-shimmer">
        Singlish to Sinhala
      </span>
    </h1>
    <p className="mt-2 text-lg text-slate-700">
      A Simple Real-time Transliteration Tool
    </p>
  </header>
);

export default Header;