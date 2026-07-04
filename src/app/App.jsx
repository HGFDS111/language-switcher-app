import MainContent from '../widgets/main-content/ui/MainContent';
import LanguageSwitcher from '../features/language-switcher/ui/LanguageSwitcher';
import cls from './App.module.scss';

function App() {
  return (
    <div className={cls.App}>
      <MainContent />
      <LanguageSwitcher />
    </div>
  );
}

export default App;