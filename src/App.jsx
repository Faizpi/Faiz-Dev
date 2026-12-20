import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Intro from "./components/Intro/Intro";
import Projects, { PROJECTS } from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import GitHubContributions from "./components/GitHubContributions";
import Links from "./components/Links";
import ProjectDetail from "./components/ProjectDetail";
import Footer from "./components/Footer";
import { LanguageProvider, useLang } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import translations from "./context/translations";

const TAB_KEYS = ["work", "experience", "skills", "contact"];

function parseHash() {
  const hash = window.location.hash || "";
  const projectMatch = hash.match(/^#project-(\d+)$/);
  if (projectMatch) {
    return { projectId: Number(projectMatch[1]), tab: null };
  }
  const normalized = hash.replace(/^#/, "").toLowerCase();
  if (TAB_KEYS.includes(normalized)) {
    return { projectId: null, tab: normalized };
  }
  if (normalized === "projects") {
    return { projectId: null, tab: "work" };
  }
  return { projectId: null, tab: null };
}

function PortfolioShell() {
  const { lang } = useLang();
  const t = translations[lang];
  const [selectedProjectId, setSelectedProjectId] = useState(() => parseHash().projectId);
  const [activeTab, setActiveTab] = useState(() => parseHash().tab || "work");
  const [isNavStuck, setIsNavStuck] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });
  const tabRefs = useRef({});
  const navSentinelRef = useRef(null);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHash();
      setSelectedProjectId(parsed.projectId);
      if (parsed.tab) {
        setActiveTab(parsed.tab);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const selectedProject = PROJECTS.find(({ id }) => id === selectedProjectId);

  const measurePill = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    if (!activeEl) return;
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: activeEl.offsetWidth > 0,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    if (selectedProject) return undefined;
    measurePill();
    window.addEventListener("resize", measurePill);
    return () => window.removeEventListener("resize", measurePill);
  }, [measurePill, lang, selectedProject]);

  useEffect(() => {
    if (selectedProject) {
      setIsNavStuck(false);
      return undefined;
    }

    const sentinel = navSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNavStuck(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-12px 0px 0px 0px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [selectedProject]);

  const selectTab = (key) => {
    setActiveTab(key);
    if (window.location.hash && window.location.hash !== `#${key}`) {
      window.history.replaceState(null, "", `#${key}`);
    }
    if (isNavStuck && navSentinelRef.current) {
      const top = navSentinelRef.current.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TAB_KEYS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TAB_KEYS.length) % TAB_KEYS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TAB_KEYS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextKey = TAB_KEYS[nextIndex];
      selectTab(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{ backgroundColor: "var(--c-bg)", color: "var(--c-text)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium"
        style={{ backgroundColor: "var(--c-pill-bg)", color: "var(--c-pill-text)" }}
      >
        {t.skipToContent}
      </a>

      {selectedProject ? (
        <div key={`project-${selectedProject.id}`} className="panel-enter">
          <ProjectDetail project={selectedProject} />
        </div>
      ) : (
        <div
          key="portfolio-home"
          className="panel-enter mx-auto max-w-[720px] px-5 pt-10 pb-8 sm:px-6 sm:pt-16"
        >
          <Intro />

          <div ref={navSentinelRef} className="mt-8 h-px w-full" aria-hidden="true" />

          <nav
            className={`sticky top-3 z-30 -mx-1.5 rounded-2xl p-1.5 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
              isNavStuck ? "sticky-nav-stuck" : ""
            }`}
            aria-label={t.tabs.ariaLabel}
            data-stuck={isNavStuck ? "true" : "false"}
          >
            <div
              role="tablist"
              aria-label={t.tabs.ariaLabel}
              className="no-scrollbar relative flex items-center gap-1 overflow-x-auto"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className="sliding-pill pointer-events-none absolute top-0 bottom-0 left-0 rounded-xl"
                  style={{
                    width: `${pillStyle.width}px`,
                    transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                    backgroundColor: "var(--c-pill-bg)",
                  }}
                />
              )}

              {TAB_KEYS.map((key, index) => {
                const selected = activeTab === key;
                return (
                  <button
                    key={key}
                    ref={(el) => {
                      tabRefs.current[key] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${key}`}
                    aria-selected={selected}
                    aria-controls={`panel-${key}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(key)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className="relative z-10 min-h-[44px] shrink-0 rounded-xl px-3.5 py-2 text-sm font-medium transition-[color,transform] duration-300 active:scale-[0.97] sm:px-4"
                    style={{
                      backgroundColor:
                        selected && !pillStyle.ready ? "var(--c-pill-bg)" : "transparent",
                      color: selected ? "var(--c-pill-text)" : "var(--c-muted)",
                    }}
                  >
                    {t.tabs[key]}
                  </button>
                );
              })}
            </div>
          </nav>

          <main id="main-content" className="mt-5">
            {activeTab === "work" && (
              <div
                key="panel-work"
                id="panel-work"
                role="tabpanel"
                aria-labelledby="tab-work"
                className="panel-enter"
              >
                <Projects />
              </div>
            )}

            {activeTab === "experience" && (
              <div
                key="panel-experience"
                id="panel-experience"
                role="tabpanel"
                aria-labelledby="tab-experience"
                className="panel-enter"
              >
                <Experience />
              </div>
            )}

            {activeTab === "skills" && (
              <div
                key="panel-skills"
                id="panel-skills"
                role="tabpanel"
                aria-labelledby="tab-skills"
                className="panel-enter space-y-6"
              >
                <Skills />
                <GitHubContributions />
              </div>
            )}

            {activeTab === "contact" && (
              <div
                key="panel-contact"
                id="panel-contact"
                role="tabpanel"
                aria-labelledby="tab-contact"
                className="panel-enter"
              >
                <Links />
              </div>
            )}
          </main>

          <Footer />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
