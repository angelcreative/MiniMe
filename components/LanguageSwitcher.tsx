import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from './Button';

/** One button that names the other language, in that language. */
export const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const next = lang === 'en' ? 'es' : 'en';
  return (
    <Button variant="secondary" lang={next} onClick={() => setLang(next)}>
      {next === 'es' ? 'Español' : 'English'}
    </Button>
  );
};
