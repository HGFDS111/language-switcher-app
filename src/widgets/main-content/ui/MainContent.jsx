import { useContext } from 'react';
import cls from './MainContent.module.scss';
import { LanguageContext } from '../../../app/providers/LanguageProvider/LanguageContext';
import { translations } from '../../../shared/config/translations';

const MainContent = () => {
  const { language } = useContext(LanguageContext);

  const text = translations[language];

  return (
    <div className={cls.MainContent}>
      <h1>{text.title}</h1>
    </div>
  );
};

export default MainContent;