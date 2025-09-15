import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-green-400">
        Startup Name Generator
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        Powered by AI to spark your next big idea.
      </p>
    </header>
  );
};
