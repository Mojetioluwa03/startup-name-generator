import React from 'react';

interface NameInputProps {
  industry: string;
  setIndustry: (industry: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const NameInput: React.FC<NameInputProps> = ({ industry, setIndustry, onGenerate, isLoading }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <input
        type="text"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        placeholder="Enter an industry (e.g., AI, Fintech, E-commerce)"
        className="flex-grow px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition-shadow"
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="px-6 py-3 font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500"
      >
        {isLoading ? 'Generating...' : 'Generate Names'}
      </button>
    </div>
  );
};
