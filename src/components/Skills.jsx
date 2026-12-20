import { useLang } from "../context/LanguageContext";
import translations from "../context/translations";

const PUBLIC = process.env.PUBLIC_URL || "";

export default function Skills() {
  const { lang } = useLang();
  const t = translations[lang].skills;

  return (
    <div className="space-y-6">
      <section className="editorial-surface rounded-2xl p-5 sm:p-6" aria-labelledby="about-heading">
        <h2
          id="about-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.aboutHeading}
        </h2>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div
            className="w-32 shrink-0 overflow-hidden rounded-xl border sm:w-36"
            style={{
              borderColor: "var(--c-border)",
              backgroundColor: "var(--c-chip)",
            }}
          >
            <img
              src={`${PUBLIC}/faizpp.jpg`}
              alt="Muhammad Faiz Bintang Pratama portrait"
              width="144"
              height="180"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="space-y-2.5 text-sm leading-relaxed">
            <p className="font-medium" style={{ color: "var(--c-heading)" }}>
              {t.aboutCaption}
            </p>
            <p style={{ color: "var(--c-text)" }}>{t.aboutNote}</p>
          </div>
        </div>
      </section>

      <section className="editorial-surface rounded-2xl p-5 sm:p-6" aria-labelledby="stack-heading">
        <h2
          id="stack-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.stackHeading}
        </h2>

        <dl className="mt-4 divide-y" style={{ borderColor: "var(--c-border)" }}>
          {t.groups.map((group) => (
            <div
              key={group.label}
              className="grid gap-2.5 py-3.5 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-4"
              style={{ borderColor: "var(--c-border)" }}
            >
              <dt className="text-sm font-medium" style={{ color: "var(--c-heading)" }}>
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: "var(--c-chip)",
                      color: "var(--c-text)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
