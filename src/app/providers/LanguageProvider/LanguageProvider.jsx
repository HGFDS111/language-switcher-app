import { useState } from "react";
import { LanguageContext } from "./LanguageContext";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("ru");

  function toggleLanguage() {
    setLanguage((currentLanguage) => {
      return currentLanguage === "ru" ? "en" : "ru";
    });
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}