import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import translations from "../context/translations";

const PUBLIC = process.env.PUBLIC_URL || "";

export default function Links() {
  const { lang } = useLang();
  const t = translations[lang].contact;

  const tiles = [
    {
      label: t.cvTitle,
      value: t.cvSubtitle,
      href: `${PUBLIC}/Muhammad Faiz Bintang Pratama - CV.pdf`,
      download: true,
      icon: <FileText size={16} aria-hidden="true" />,
    },
    {
      label: "Email",
      value: "faizbintang1244@gmail.com",
      href: "mailto:faizbintang1244@gmail.com",
      icon: <Mail size={16} aria-hidden="true" />,
    },
    {
      label: "GitHub",
      value: "@Faizpi",
      href: "https://github.com/Faizpi",
      external: true,
    },
    {
      label: "LinkedIn",
      value: "Muhammad Faiz Bintang Pratama",
      href: "https://www.linkedin.com/in/faiz-pratama/",
      external: true,
    },
    {
      label: "WhatsApp",
      value: "+62 878-7165-6326",
      href: "https://wa.me/6287871656326",
      external: true,
    },
    {
      label: "Instagram",
      value: "@faiz_pratama02",
      href: "https://instagram.com/faiz_pratama02",
      external: true,
    },
  ];

  return (
    <section
      className="editorial-surface rounded-2xl p-5 sm:p-6"
      aria-labelledby="contact-heading"
    >
      <h2
        id="contact-heading"
        className="text-base font-semibold tracking-tight"
        style={{ color: "var(--c-heading)" }}
      >
        {t.heading}
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--c-text)" }}>
        {t.intro}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {tiles.map((tile) => (
          <a
            key={tile.label}
            href={tile.href}
            target={tile.external ? "_blank" : undefined}
            rel={tile.external ? "noopener noreferrer" : undefined}
            download={tile.download}
            className="editorial-surface editorial-surface-interactive flex min-h-[60px] items-center justify-between gap-3 rounded-xl px-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium" style={{ color: "var(--c-heading)" }}>
                {tile.label}
              </p>
              <p className="mt-0.5 truncate text-xs" style={{ color: "var(--c-muted)" }}>
                {tile.value}
              </p>
            </div>
            <span className="shrink-0" style={{ color: "var(--c-muted)" }}>
              {tile.icon || <ArrowUpRight size={16} aria-hidden="true" />}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
