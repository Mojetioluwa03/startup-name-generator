
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { NameInput } from './components/NameInput';
import { NameList } from './components/NameList';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { StartupName } from './types';
import { generateStartupNames } from './services/geminiService';

const App: React.FC = () => {
  const [industry, setIndustry] = useState<string>('');
  const [names, setNames] = useState<StartupName[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!industry.trim()) {
      setError('Please enter an industry.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setNames([]);

    try {
      const generatedNames = await generateStartupNames(industry);
      setNames(generatedNames);
    } catch (err) {
      console.error(err);
      setError('Failed to generate names. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [industry]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-8">
          <NameInput
            industry={industry}
            setIndustry={setIndustry}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            {names.length > 0 && <NameList names={names} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
