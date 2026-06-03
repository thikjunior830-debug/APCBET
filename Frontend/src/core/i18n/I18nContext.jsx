import { useCallback, useMemo, useState } from "react";
import { I18nContext } from "./i18nContext.js";
import { translations } from "./translations.js";

function readSavedLanguage() {
  if (typeof window === "undefined") return "kh";
  const saved = window.localStorage.getItem("apc_language");
  return translations[saved] ? saved : "kh";
}

export function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(() => readSavedLanguage());

  const setLanguage = useCallback((nextLanguage) => {
    if (!translations[nextLanguage]) return;
    setLanguageState(nextLanguage);
    window.localStorage.setItem("apc_language", nextLanguage);
  }, []);

  const t = useCallback(
    (key) => translations[language]?.[key] || translations.en[key] || key,
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
