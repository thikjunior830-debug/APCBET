import { useEffect, useState } from "react";
import { useI18n } from "../../core/i18n/useI18n.js";
import { languageOptions } from "../../core/i18n/translations.js";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();
  const [open, setOpen] = useState(false);
  const current = languageOptions.find((option) => option.code === language) || languageOptions[0];

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("apc-close-language-menu", close);
    return () => window.removeEventListener("apc-close-language-menu", close);
  }, []);

  return (
    <div className="language-switcher">
      <button
        className="language-button"
        type="button"
        aria-label={t("language")}
        aria-expanded={open}
        onClick={() => {
          window.dispatchEvent(new Event("apc-close-profile-menu"));
          setOpen((value) => !value);
        }}
      >
        {current.shortLabel}
      </button>
      {open ? (
        <div className="language-menu">
          {languageOptions.map((option) => (
            <button
              className={option.code === language ? "active" : ""}
              key={option.code}
              type="button"
              onClick={() => {
                setLanguage(option.code);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
