import React, { useEffect, useRef, useState } from "react";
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
  const tabRefs = useRef({});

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

  const selectTab = (key) => {
    setActiveTab(key);
    if (window.location.hash && window.location.hash !== `#${key}`) {
      window.history.replaceState(null, "", `#${key}`);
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
        <ProjectDetail project={selectedProject} />
      ) : (
        <div className="mx-auto max-w-[720px] px-5 pt-10 pb-8 sm:px-6 sm:pt-16">
          <Intro />

          <nav className="mt-8" aria-label={t.tabs.ariaLabel}>
            <div
              role="tablist"
              aria-label={t.tabs.ariaLabel}
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
            >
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
                    className="min-h-[44px] shrink-0 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors sm:px-4"
                    style={{
                      backgroundColor: selected ? "var(--c-pill-bg)" : "transparent",
                      color: selected ? "var(--c-pill-text)" : "var(--c-muted)",
                    }}
                  >
                    {t.tabs[key]}
                  </button>
                );
              })}
            </div>
          </nav>

          <main id="main-content" className="mt-6">
            {activeTab === "work" && (
              <div id="panel-work" role="tabpanel" aria-labelledby="tab-work">
                <Projects />
              </div>
            )}

            {activeTab === "experience" && (
              <div id="panel-experience" role="tabpanel" aria-labelledby="tab-experience">
                <Experience />
              </div>
            )}

            {activeTab === "skills" && (
              <div
                id="panel-skills"
                role="tabpanel"
                aria-labelledby="tab-skills"
                className="space-y-6"
              >
                <Skills />
                <GitHubContributions />
              </div>
            )}

            {activeTab === "contact" && (
              <div id="panel-contact" role="tabpanel" aria-labelledby="tab-contact">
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
