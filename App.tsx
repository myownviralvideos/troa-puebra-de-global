
import React, { useState, useCallback } from 'react';
import { TrafficGenerator } from './components/TrafficGenerator';
import { StreamManager } from './components/StreamManager';
import { Header } from './components/Header';
import { translations } from './constants/translations';
import type { Language, View } from './types';
import { LocalizationContext } from './contexts/LocalizationContext';

const App: React.FC = () => {
  const [view, setView] = useState<View>('traffic');
  const [language, setLanguage] = useState<Language>('en');

  const t = useCallback((key: keyof typeof translations['en']) => {
    return translations[language][key] || key;
  }, [language]);

  const localizationContextValue = {
    language,
    setLanguage,
    t,
  };

  return (
    <LocalizationContext.Provider value={localizationContextValue}>
      <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
        <Header currentView={view} setView={setView} />
        <main className="p-4 sm:p-6 lg:p-8">
          {view === 'traffic' && <TrafficGenerator />}
          {view === 'stream' && <StreamManager />}
        </main>
      </div>
    </LocalizationContext.Provider>
  );
};

export default App;
