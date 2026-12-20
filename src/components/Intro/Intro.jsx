import { useLang } from "../../context/LanguageContext";
import translations from "../../context/translations";

const PUBLIC = process.env.PUBLIC_URL || "";

export default function Intro() {
  const { lang } = useLang();
  const t = translations[lang].intro;

  return (
    <header className="space-y-6">
      <div className="flex items-center gap-4">
        <div
          className="h-14 w-14 shrink-0 overflow-hidden rounded-full border"
          style={{
            borderColor: "var(--c-border-strong)",
            backgroundColor: "var(--c-chip)",
          }}
        >
          <img
            src={`${PUBLIC}/Faiz.png`}
            alt="Muhammad Faiz Bintang Pratama"
            width="56"
            height="56"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0">
          <h1
            className="font-semibold tracking-tight"
            style={{
              color: "var(--c-heading)",
              fontSize: "clamp(1.125rem, 2.5vw, 1.375rem)",
              lineHeight: 1.25,
            }}
          >
            {t.greeting}
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--c-muted)" }}>
            {t.role} · {t.location}
          </p>
        </div>
      </div>

      <div className="space-y-3.5 text-[15px] leading-relaxed" style={{ color: "var(--c-text)" }}>
        <p>{t.bioPrimary}</p>
        <p>{t.bioSecondary}</p>
        <p style={{ color: "var(--c-muted)" }}>
          {t.ctaLead}{" "}
          <a
            href={`${PUBLIC}/Muhammad Faiz Bintang Pratama - CV.pdf`}
            download
            className="editorial-link font-medium"
          >
            {t.ctaCv}
          </a>
          {t.ctaOr}{" "}
          <a
            href="mailto:faizbintang1244@gmail.com"
            className="editorial-link font-medium"
          >
            faizbintang1244@gmail.com
          </a>
          . {t.ctaConnectLead}{" "}
          <a
            href="https://www.linkedin.com/in/faiz-pratama/"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-medium"
          >
            LinkedIn
          </a>{" "}
          {t.ctaAnd}{" "}
          <a
            href="https://github.com/Faizpi"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-medium"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </header>
  );
}
