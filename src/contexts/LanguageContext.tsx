import React, { createContext, useContext, useState, ReactNode } from 'react';
import { translations, TranslationKey } from '@/translations/translations';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

interface LanguageContextType {
  currentLanguage: Language;
  setCurrentLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
}

const languages: Language[] = [
  { code: "sn", name: "Shona", nativeName: "ChiShona", flag: "🇿🇼" },
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "nd", name: "Ndebele", nativeName: "IsiNdebele", flag: "🇿🇼" },
];

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]); // Shona is default

  const t = (key: TranslationKey): string => {
    const langCode = currentLanguage.code as 'sn' | 'en' | 'nd';
    return translations[langCode][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        setCurrentLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export { languages };