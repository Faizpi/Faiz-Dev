import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import translations from "../context/translations";
import PROJECTS from "../data/projects";

export { PROJECTS };

const CATEGORIES = ["all", "mobile", "web", "tools", "gis"];

export default function Projects() {
  const { lang } = useLang();
  const t = translations[lang].work;
  const [category, setCategory] = useState("all");
  const [preview, setPreview] = useState({ src: null, alt: "", x: 0, y: 0 });

  const filteredProjects =
    category === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  const countByCategory = (key) =>
    key === "all"
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.category === key).length;

  const handleRowEnter = (project, event) => {
    if (!project.image) {
      setPreview({ src: null, alt: "", x: 0, y: 0 });
      return;
    }
    setPreview({
      src: project.image,
      alt: project.title,
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handleRowMove = (event) => {
    if (!preview.src) return;
    setPreview((prev) => ({ ...prev, x: event.clientX, y: event.clientY }));
  };

  const handleRowLeave = () => {
    setPreview({ src: null, alt: "", x: 0, y: 0 });
  };

  return (
    <div className="space-y-6">
      <section
        className="editorial-surface rounded-2xl p-5 sm:p-6"
        aria-labelledby="projects-heading"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="projects-heading"
            className="text-base font-semibold tracking-tight"
            style={{ color: "var(--c-heading)" }}
          >
            {t.projectsHeading}
          </h2>
          <span className="font-mono text-xs tabular-nums" style={{ color: "var(--c-muted)" }}>
            {t.countLabel(filteredProjects.length)}
          </span>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label={t.filterLabel}
        >
          {CATEGORIES.map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                aria-pressed={active}
                className="min-h-[44px] sm:min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ease-out active:scale-[0.96]"
                style={{
                  backgroundColor: active ? "var(--c-pill-bg)" : "var(--c-chip)",
                  color: active ? "var(--c-pill-text)" : "var(--c-text)",
                }}
              >
                {t.filters[key]}{" "}
                <span className="font-mono opacity-75">({countByCategory(key)})</span>
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-6 py-8 text-center">
            <p className="text-sm" style={{ color: "var(--c-muted)" }}>
              {t.emptyFilter}
            </p>
            <button
              type="button"
              onClick={() => setCategory("all")}
              className="editorial-link mt-3 min-h-[44px] px-3 text-sm font-medium"
            >
              {t.resetFilter}
            </button>
          </div>
        ) : (
          <ul
            key={category}
            className="row-list list-fluid mt-4"
            onMouseLeave={handleRowLeave}
          >
            {filteredProjects.map((project) => {
              const subtitle =
                typeof project.subtitle === "string"
                  ? project.subtitle
                  : project.subtitle[lang];

              return (
                <li
                  key={project.id}
                  className="row-item"
                  onMouseEnter={(e) => handleRowEnter(project, e)}
                  onMouseMove={handleRowMove}
                >
                  <div className="flex items-start justify-between gap-3 py-4">
                    <a
                      href={`#project-${project.id}`}
                      className="group flex min-w-0 flex-1 items-start gap-3.5 rounded-lg py-0.5 text-left transition-transform duration-150 active:scale-[0.995]"
                    >
                      {project.image && (
                        <div
                          className="mt-0.5 h-12 w-20 shrink-0 overflow-hidden rounded-lg border sm:h-14 sm:w-24"
                          style={{
                            borderColor: "var(--c-border)",
                            backgroundColor: "var(--c-chip)",
                          }}
                        >
                          <img
                            src={project.image}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                          />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3
                            className="text-[15px] font-medium transition-colors group-hover:underline"
                            style={{ color: "var(--c-heading)" }}
                          >
                            {project.title}
                          </h3>
                          <span className="text-sm" style={{ color: "var(--c-muted)" }}>
                            {subtitle}
                          </span>
                        </div>
                        <p
                          className="mt-1.5 font-mono text-xs tabular-nums"
                          style={{ color: "var(--c-muted)" }}
                        >
                          {project.org} · {project.year} · {project.tags.slice(0, 3).join(", ")}
                        </p>
                      </div>
                    </a>

                    <div className="flex shrink-0 items-center gap-1 pt-0.5">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} external link`}
                          className="group/ext flex h-11 w-11 items-center justify-center rounded-lg transition-colors active:scale-95"
                          style={{ color: "var(--c-muted)" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "var(--c-hover)";
                            e.currentTarget.style.color = "var(--c-heading)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = "var(--c-muted)";
                          }}
                        >
                          <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div
          className="mt-2 border-t pt-4 text-sm"
          style={{ borderColor: "var(--c-border)", color: "var(--c-muted)" }}
        >
          {t.morePrompt}{" "}
          <a
            href="https://github.com/Faizpi/"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-medium"
          >
            GitHub
          </a>
          .
        </div>
      </section>

      <section
        className="editorial-surface rounded-2xl p-5 sm:p-6"
        aria-labelledby="capabilities-heading"
      >
        <h2
          id="capabilities-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.whatIBuildHeading}
        </h2>
        <dl className="editorial-divide mt-4">
          {t.capabilities.map((item) => (
            <div
              key={item.title}
              className="grid gap-1 py-3.5 sm:grid-cols-[190px_1fr] sm:gap-4"
            >
              <dt className="text-sm font-medium" style={{ color: "var(--c-heading)" }}>
                {item.title}
              </dt>
              <dd className="text-sm leading-relaxed" style={{ color: "var(--c-muted)" }}>
                {item.desc}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {preview.src && (
        <div
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          style={{
            transform: `translate3d(${Math.min(preview.x + 22, window.innerWidth - 296)}px, ${Math.max(
              16,
              Math.min(preview.y - 72, window.innerHeight - 190)
            )}px, 0)`,
          }}
          aria-hidden="true"
        >
          <img
            src={preview.src}
            alt={preview.alt}
            className="h-40 w-64 rounded-xl object-cover"
            style={{
              boxShadow: "var(--sh-preview)",
              backgroundColor: "var(--c-surface)",
            }}
          />
        </div>
      )}
    </div>
  );
}
