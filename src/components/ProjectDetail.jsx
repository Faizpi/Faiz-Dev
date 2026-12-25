import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import translations from "../context/translations";
import Footer from "./Footer";

export default function ProjectDetail({ project }) {
  const { lang } = useLang();
  const t = translations[lang].projectDetail;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const subtitle =
    typeof project.subtitle === "string" ? project.subtitle : project.subtitle[lang];
  const desc = typeof project.desc === "string" ? project.desc : project.desc[lang];
  const impact =
    project.impact &&
    (typeof project.impact === "string" ? project.impact : project.impact[lang]);
  const gallery = project.gallery ?? [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [project.id]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % gallery.length);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, gallery.length]);

  return (
    <div className="mx-auto max-w-[720px] px-5 pt-10 pb-12 sm:px-6 sm:pt-16">
      <main id="main-content" className="space-y-8">
        <div>
          <a
            href="#work"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg text-sm font-medium transition-colors"
            style={{ color: "var(--c-muted)" }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{t.backToProjects}</span>
          </a>
        </div>

        <header className="space-y-4">
          <p className="font-mono text-xs tabular-nums" style={{ color: "var(--c-muted)" }}>
            {project.org} · {project.year} · {t.detailsLabel}
          </p>
          <div className="space-y-2">
            <h1
              className="font-semibold tracking-tight"
              style={{
                color: "var(--c-heading)",
                fontSize: "clamp(1.5rem, 3.5vw, 2rem)",
                lineHeight: 1.2,
              }}
            >
              {project.title}
            </h1>
            <p className="text-base" style={{ color: "var(--c-muted)" }}>
              {subtitle}
            </p>
          </div>
          <p className="text-[15px] leading-relaxed" style={{ color: "var(--c-text)" }}>
            {desc}
          </p>

          {impact && (
            <div
              className="rounded-xl border px-4 py-3 text-sm font-medium"
              style={{
                borderColor: "var(--c-border)",
                backgroundColor: "var(--c-surface)",
                color: "var(--c-heading)",
              }}
            >
              {impact}
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--c-chip)",
                  color: "var(--c-text)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.link || project.repo) && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium"
                >
                  <span>{project.repo ? t.visitDemo : t.visitProject}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium"
                >
                  <span>{t.visitRepo}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>

        <section aria-labelledby="gallery-heading" className="space-y-4">
          <h2
            id="gallery-heading"
            className="text-base font-semibold tracking-tight"
            style={{ color: "var(--c-heading)" }}
          >
            {t.galleryHeading}
          </h2>

          {gallery.length === 0 ? (
            <div
              className="rounded-2xl border border-dashed px-5 py-10 text-center text-sm"
              style={{
                borderColor: "var(--c-border-strong)",
                color: "var(--c-muted)",
              }}
            >
              {t.emptyGallery}
            </div>
          ) : (
            <div className="space-y-5">
              {gallery.map((image, index) => (
                <figure key={`${image}-${index}`} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={t.openLightbox(project.title, index + 1)}
                    className="editorial-surface editorial-surface-interactive block w-full overflow-hidden rounded-2xl p-2 text-left"
                  >
                    <img
                      src={image}
                      alt={`${project.title} project image ${index + 1}`}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="block h-auto w-full rounded-xl"
                    />
                  </button>
                  <figcaption
                    className="text-center text-xs"
                    style={{ color: "var(--c-muted)" }}
                  >
                    {t.imageCaption(project.title, index + 1)}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      {lightboxIndex !== null && gallery[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.imageCaption(project.title, lightboxIndex + 1)}
          className="backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="modal-pop relative max-h-[90vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.closeLightbox}
              className="absolute -top-12 right-0 flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25 active:scale-95"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <img
              src={gallery[lightboxIndex]}
              alt={`${project.title} project image ${lightboxIndex + 1}`}
              className="max-h-[85vh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
