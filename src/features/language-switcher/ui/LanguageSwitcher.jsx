import { useContext } from 'react';
import cls from './LanguageSwitcher.module.scss';
import { LanguageContext } from '../../../app/providers/LanguageProvider/LanguageContext';
import { translations } from '../../../shared/config/translations';

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  const text = translations[language];

  return (
    <div className={cls.LanguageSwitcher}>
      <button onClick={toggleLanguage}>{text.buttonText}</button>
    </div>
  );
};

export default LanguageSwitcher;