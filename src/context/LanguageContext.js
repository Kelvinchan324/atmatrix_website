import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { toSimplifiedChinese } from '../content/chineseConversion';

const supportedLanguages = ['en', 'zh-Hant', 'zh-Hans'];
const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  isZh: false,
  isZhHans: false,
  localize: value => value
});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('atmatrix-language');
    return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en';
  });

  useEffect(() => {
    localStorage.setItem('atmatrix-language', language);
    document.documentElement.lang = language === 'zh-Hans'
      ? 'zh-Hans-HK'
      : language === 'zh-Hant' ? 'zh-Hant-HK' : 'en-HK';
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    isZh: language !== 'en',
    isZhHans: language === 'zh-Hans',
    localize: valueToLocalize => language === 'zh-Hans'
      ? toSimplifiedChinese(valueToLocalize)
      : valueToLocalize
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
