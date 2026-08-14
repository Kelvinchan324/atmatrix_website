import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext({ language: 'en', setLanguage: () => {}, isZh: false });

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => localStorage.getItem('atmatrix-language') || 'en');

  useEffect(() => {
    localStorage.setItem('atmatrix-language', language);
    document.documentElement.lang = language === 'zh-Hant' ? 'zh-Hant-HK' : 'en-HK';
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, isZh: language === 'zh-Hant' }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
