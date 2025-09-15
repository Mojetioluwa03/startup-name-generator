import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="w-12 h-12 border-4 border-t-green-500 border-gray-600 rounded-full animate-spin"></div>
    </div>
  );
};
