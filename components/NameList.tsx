import React from 'react';
import type { StartupName } from '../types';

interface NameListProps {
  names: StartupName[];
}

export const NameList: React.FC<NameListProps> = ({ names }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {names.map((item, index) => (
        <div 
          key={index}
          className="bg-gray-800 border border-gray-700 rounded-lg p-5 transition-transform transform hover:scale-105 hover:border-green-500 shadow-lg"
        >
          <h3 className="text-xl font-bold text-green-400">{item.name}</h3>
          <p className="mt-1 text-gray-300 italic">"{item.tagline}"</p>
        </div>
      ))}
    </div>
  );
};
