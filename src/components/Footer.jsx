import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import translations from "../context/translations";

function formatJakartaTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta",
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function Footer() {
  const { lang, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const t = translations[lang].footer;
  const [clock, setClock] = useState(formatJakartaTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatJakartaTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer
      className="mt-14 border-t pt-6 pb-8"
      style={{ borderColor: "var(--c-border)" }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs"
          style={{ color: "var(--c-muted)" }}
        >
          <span>© 2026 Muhammad Faiz Bintang Pratama</span>
          {clock && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {clock} {t.locationTz}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.switchLang}
            title={t.switchLang}
            className="editorial-surface editorial-surface-interactive flex h-11 min-w-[44px] items-center justify-center rounded-xl px-3 font-mono text-xs font-medium"
            style={{ color: "var(--c-heading)" }}
          >
            {lang === "en" ? "ID" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.switchToLight : t.switchToDark}
            aria-pressed={theme === "dark"}
            title={theme === "dark" ? t.switchToLight : t.switchToDark}
            className="editorial-surface editorial-surface-interactive flex h-11 w-11 items-center justify-center rounded-xl"
            style={{ color: "var(--c-heading)" }}
          >
            {theme === "dark" ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
