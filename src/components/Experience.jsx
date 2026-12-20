import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import translations from "../context/translations";

const PUBLIC = process.env.PUBLIC_URL || "";

const CERTIFICATIONS = [
  {
    year: "May 2026",
    logo: `${PUBLIC}/idccamp.png`,
    institution: "AI Multi-platform App Developer Expert",
    subtitle: "IDCamp Indosat Ooredoo Hutchison",
    skills: ["Flutter", "AI", "Multi-platform"],
  },
  {
    year: "May 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Back-End Pemula dengan JavaScript",
    subtitle: "Dicoding Indonesia",
    skills: ["Back-End Web Development"],
  },
  {
    year: "Apr 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Fundamental Aplikasi Web dengan React",
    subtitle: "Dicoding Indonesia",
    skills: ["Web Application Development", "React.js"],
  },
  {
    year: "Apr 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Membuat Aplikasi Web dengan React",
    subtitle: "Dicoding Indonesia",
    skills: ["React.js"],
  },
  {
    year: "Apr 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Membuat Front-End Web untuk Pemula",
    subtitle: "Dicoding Indonesia",
    skills: ["Front-End Development"],
  },
  {
    year: "Mar 2026",
    logo: `${PUBLIC}/idccamp.png`,
    institution: "AI Multi-platform App Developer Intermediate",
    subtitle: "IDCamp Indosat Ooredoo Hutchison",
    skills: ["Flutter", "AI", "Multi-platform"],
  },
  {
    year: "Mar 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Dasar Pemrograman JavaScript",
    subtitle: "Dicoding Indonesia",
    skills: ["JavaScript"],
  },
  {
    year: "Feb 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Dasar Pemrograman Web",
    subtitle: "Dicoding Indonesia",
    skills: ["Web Development"],
  },
  {
    year: "Feb 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Dasar Cloud dan Gen AI di AWS",
    subtitle: "Dicoding Indonesia",
    skills: ["Generative AI", "Cloud Computing"],
  },
  {
    year: "Feb 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    subtitle: "Dicoding Indonesia",
    skills: ["Logic Programming"],
  },
  {
    year: "Feb 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    subtitle: "Dicoding Indonesia",
    skills: ["Software Engineering"],
  },
  {
    year: "Feb 2026",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Fundamental Aplikasi Flutter",
    subtitle: "Dicoding Indonesia",
    skills: ["Flutter", "Mobile Application Development"],
  },
  {
    year: "Oct 2025",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Membuat Aplikasi Flutter untuk Pemula",
    subtitle: "Dicoding Indonesia",
    skills: ["Flutter", "Responsive"],
  },
  {
    year: "Sep 2025",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Belajar Dasar AI",
    subtitle: "Dicoding Indonesia",
    skills: ["Machine Learning", "Deep Learning"],
  },
  {
    year: "Sep 2025",
    logo: `${PUBLIC}/dicoding.png`,
    institution: "Memulai Pemrograman dengan Dart",
    subtitle: "Dicoding Indonesia",
    skills: ["Dart", "Object-Oriented Programming"],
  },
  {
    year: "Feb 2025",
    logo: "https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_1200x630.png",
    institution: "Fundamentals of Analytics on AWS",
    subtitle: "Amazon Web Services (AWS)",
    skills: ["Data Lakes", "Data Analytics", "AWS Services"],
  },
  {
    year: "Jan 2025",
    logo: `${PUBLIC}/Udemy.png`,
    institution: "The Complete 2024 Web Development Bootcamp",
    subtitle: "Udemy",
    skills: ["HTML", "CSS", "JavaScript", "Node.js", "React.js"],
  },
  {
    year: "Jan 2025",
    logo: `${PUBLIC}/Udemy.png`,
    institution: "Front-End Web Developer Bootcamp",
    subtitle: "Udemy",
    skills: ["Frontend Development", "Modern Tools"],
  },
  {
    year: "Dec 2024",
    logo: `${PUBLIC}/Udemy.png`,
    institution: "Basics of Database Design & Development",
    subtitle: "Udemy",
    skills: ["Database", "ERD", "Normalization", "SQL"],
  },
];

function TimelineItem({ logo, alt, period, title, subtitle, bullets = [], tags = [] }) {
  return (
    <li className="py-4 first:pt-2 last:pb-0">
      <div className="flex items-start gap-3.5">
        <div
          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1"
          style={{ borderColor: "var(--c-border)" }}
        >
          <img
            src={logo}
            alt={alt}
            width="32"
            height="32"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="text-[15px] font-medium" style={{ color: "var(--c-heading)" }}>
              {title}
            </h3>
            <span
              className="shrink-0 font-mono text-xs tabular-nums"
              style={{ color: "var(--c-muted)" }}
            >
              {period}
            </span>
          </div>
          <p className="text-sm" style={{ color: "var(--c-muted)" }}>
            {subtitle}
          </p>

          {bullets.length > 0 && (
            <ul
              className="list-disc space-y-1 pl-4 pt-1 text-sm leading-relaxed"
              style={{ color: "var(--c-text)" }}
            >
              {bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md px-2 py-0.5 text-xs"
                  style={{
                    backgroundColor: "var(--c-chip)",
                    color: "var(--c-muted)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  const { lang } = useLang();
  const t = translations[lang].experience;
  const [showAllCerts, setShowAllCerts] = useState(false);

  const visibleCerts = showAllCerts ? CERTIFICATIONS : CERTIFICATIONS.slice(0, 6);

  return (
    <div className="space-y-6">
      <section
        className="editorial-surface rounded-2xl p-5 sm:p-6"
        aria-labelledby="internship-exp-heading"
      >
        <h2
          id="internship-exp-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.sectionInternshipExperience}
        </h2>
        <ul className="editorial-divide mt-3">
          {t.internships.map((item, idx) => (
            <TimelineItem
              key={idx}
              logo={`${PUBLIC}/${item.logo}`}
              alt={item.alt}
              period={item.period}
              title={item.title}
              subtitle={item.company}
              bullets={item.bullets}
              tags={item.tags}
            />
          ))}
        </ul>
      </section>

      <section
        className="editorial-surface rounded-2xl p-5 sm:p-6"
        aria-labelledby="freelance-exp-heading"
      >
        <h2
          id="freelance-exp-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.sectionFreelanceExperience}
        </h2>
        <ul className="editorial-divide mt-3">
          {t.freelance.map((item, idx) => (
            <TimelineItem
              key={idx}
              logo={`${PUBLIC}/${item.logo}`}
              alt={item.alt}
              period={item.period}
              title={item.title}
              subtitle={item.company}
              bullets={item.bullets}
              tags={item.tags}
            />
          ))}
        </ul>
      </section>

      <section className="editorial-surface rounded-2xl p-5 sm:p-6" aria-labelledby="edu-heading">
        <h2
          id="edu-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.sectionEducation}
        </h2>
        <ul className="editorial-divide mt-3">
          {t.education.map((item, idx) => (
            <TimelineItem
              key={idx}
              logo={`${PUBLIC}/${item.logo}`}
              alt={item.alt}
              period={item.period}
              title={item.title}
              subtitle={item.institution}
              bullets={item.bullets}
            />
          ))}
        </ul>
      </section>

      <section className="editorial-surface rounded-2xl p-5 sm:p-6" aria-labelledby="org-heading">
        <h2
          id="org-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.sectionOrganizations}
        </h2>
        <ul className="editorial-divide mt-3">
          {t.organizations.map((item, idx) => (
            <TimelineItem
              key={idx}
              logo={`${PUBLIC}/${item.logo}`}
              alt={item.alt}
              period={item.period}
              title={item.title}
              subtitle={item.institution}
              bullets={item.bullets}
            />
          ))}
        </ul>
      </section>

      <section className="editorial-surface rounded-2xl p-5 sm:p-6" aria-labelledby="cert-heading">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="cert-heading"
            className="text-base font-semibold tracking-tight"
            style={{ color: "var(--c-heading)" }}
          >
            {t.sectionCertifications}
          </h2>
          <span className="font-mono text-xs tabular-nums" style={{ color: "var(--c-muted)" }}>
            {CERTIFICATIONS.length}
          </span>
        </div>

        <ul className="editorial-divide mt-3">
          {visibleCerts.map((item, idx) => (
            <TimelineItem
              key={`${item.institution}-${idx}`}
              logo={item.logo}
              alt={item.subtitle}
              period={item.year}
              title={item.institution}
              subtitle={item.subtitle}
              tags={item.skills}
            />
          ))}
        </ul>

        <div className="mt-4 border-t pt-4" style={{ borderColor: "var(--c-border)" }}>
          <button
            type="button"
            onClick={() => setShowAllCerts((prev) => !prev)}
            aria-expanded={showAllCerts}
            className="editorial-link min-h-[44px] text-sm font-medium"
          >
            {showAllCerts ? t.showFewerCerts : t.showAllCerts(CERTIFICATIONS.length)}
          </button>
        </div>
      </section>
    </div>
  );
}
