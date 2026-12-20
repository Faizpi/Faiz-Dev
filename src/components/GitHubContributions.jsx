import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import translations from "../context/translations";

const GITHUB_USERNAME = "Faizpi";
const FIRST_CONTRIBUTION_YEAR = 2023;

const MONTH_FORMATTERS = {
  en: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }),
  id: new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" }),
};

const DATE_FORMATTERS = {
  en: new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }),
  id: new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }),
};

const LEVEL_CLASSES = [
  "bg-zinc-200 dark:bg-white/[0.07]",
  "bg-zinc-300 dark:bg-white/25",
  "bg-zinc-500 dark:bg-white/45",
  "bg-zinc-700 dark:bg-white/70",
  "bg-zinc-900 dark:bg-white/95",
];

function getContributionLevel(count, maximum) {
  if (count === 0 || maximum === 0) return 0;
  return Math.min(4, Math.ceil((count / maximum) * 4));
}

function getMonthLabels(weeks, lang) {
  let previousMonth = -1;

  return weeks.map((week) => {
    const firstDay = week.contributionDays[0];
    if (!firstDay) return "";

    const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
    if (month === previousMonth) return "";

    previousMonth = month;
    return MONTH_FORMATTERS[lang].format(new Date(`${firstDay.date}T00:00:00Z`));
  });
}

function ContributionSkeleton({ label }) {
  return (
    <div className="space-y-3" role="status" aria-live="polite">
      <p className="text-xs" style={{ color: "var(--c-muted)" }}>
        {label}
      </p>
      <div className="grid grid-flow-col grid-rows-7 gap-[2px]" aria-hidden="true">
        {Array.from({ length: 371 }, (_, index) => (
          <span
            key={index}
            className="aspect-square min-w-0 rounded-[2px] bg-zinc-200 dark:bg-white/10"
          />
        ))}
      </div>
    </div>
  );
}

export default function GitHubContributions() {
  const currentYear = new Date().getFullYear();
  const years = useMemo(
    () =>
      Array.from(
        { length: currentYear - FIRST_CONTRIBUTION_YEAR + 1 },
        (_, index) => currentYear - index
      ),
    [currentYear]
  );
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [calendar, setCalendar] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const { lang } = useLang();
  const t = translations[lang].contributions;

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      setStatus("loading");

      try {
        const response = await fetch(`/api/github-contributions?year=${selectedYear}`, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Unable to load contributions");

        setCalendar(await response.json());
        setStatus("success");
      } catch (error) {
        if (error.name !== "AbortError") {
          setCalendar(null);
          setStatus("error");
        }
      }
    }

    loadContributions();
    return () => controller.abort();
  }, [selectedYear, retryCount]);

  const weeks = calendar?.weeks ?? [];
  const maximum = Math.max(
    0,
    ...weeks.flatMap((week) => week.contributionDays.map((day) => day.contributionCount))
  );
  const monthLabels = getMonthLabels(weeks, lang);

  return (
    <section
      className="editorial-surface rounded-2xl p-5 sm:p-6"
      aria-labelledby="contributions-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2
          id="contributions-heading"
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--c-heading)" }}
        >
          {t.title}
        </h2>
        <span
          className="font-mono text-xs tabular-nums"
          style={{ color: "var(--c-muted)" }}
          aria-live="polite"
        >
          {status === "success" ? t.total(calendar.totalContributions) : t.activity}
        </span>
      </div>

      <div
        className="mt-4 flex flex-wrap gap-2"
        role="group"
        aria-label={t.yearFilter}
      >
        {years.map((year) => {
          const isSelected = year === selectedYear;
          return (
            <button
              key={year}
              type="button"
              onClick={() => setSelectedYear(year)}
              aria-pressed={isSelected}
              className="min-h-[44px] sm:min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs font-medium tabular-nums transition-all duration-200 active:scale-[0.97]"
              style={{
                backgroundColor: isSelected ? "var(--c-pill-bg)" : "var(--c-chip)",
                color: isSelected ? "var(--c-pill-text)" : "var(--c-text)",
              }}
            >
              {year}
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 rounded-xl border p-3.5"
        style={{
          borderColor: "var(--c-border)",
          backgroundColor: "var(--c-bg)",
        }}
      >
        {status === "loading" && <ContributionSkeleton label={t.loading(selectedYear)} />}

        {status === "error" && (
          <div className="py-6 text-center" role="alert">
            <p className="text-sm" style={{ color: "var(--c-muted)" }}>
              {t.error}
            </p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="editorial-link mt-2 min-h-[44px] px-3 text-sm font-medium"
            >
              {t.retry}
            </button>
          </div>
        )}

        {status === "success" && weeks.length === 0 && (
          <p className="py-6 text-center text-sm" style={{ color: "var(--c-muted)" }}>
            {t.empty(selectedYear)}
          </p>
        )}

        {status === "success" && weeks.length > 0 && (
          <>
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[560px]">
                <div
                  className="mb-1.5 grid gap-[2px] pl-6 text-[10px] leading-none"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                    color: "var(--c-muted)",
                  }}
                  aria-hidden="true"
                >
                  {monthLabels.map((month, index) => (
                    <span key={`${month}-${index}`} className="overflow-visible whitespace-nowrap">
                      {month}
                    </span>
                  ))}
                </div>

                <div className="flex gap-1">
                  <div
                    className="grid w-5 shrink-0 grid-rows-7 gap-[2px] text-[9px] leading-none"
                    style={{ color: "var(--c-muted)" }}
                    aria-hidden="true"
                  >
                    <span />
                    <span>{t.monday}</span>
                    <span />
                    <span>{t.wednesday}</span>
                    <span />
                    <span>{t.friday}</span>
                    <span />
                  </div>
                  <div
                    className="grid min-w-0 flex-1 grid-flow-col grid-rows-7 gap-[2px]"
                    style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                    role="grid"
                    aria-label={t.calendar(selectedYear)}
                  >
                    {weeks
                      .flatMap((week) => week.contributionDays)
                      .map((day) => {
                        const level = getContributionLevel(day.contributionCount, maximum);
                        const label = t.day(
                          day.contributionCount,
                          DATE_FORMATTERS[lang].format(new Date(`${day.date}T00:00:00Z`))
                        );
                        return (
                          <span
                            key={day.date}
                            role="gridcell"
                            tabIndex={0}
                            aria-label={label}
                            title={label}
                            className={`aspect-square min-w-0 rounded-[2px] ${LEVEL_CLASSES[level]}`}
                          />
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs"
              style={{ borderColor: "var(--c-border)", color: "var(--c-muted)" }}
            >
              <p className="font-mono tabular-nums">
                {t.summary(calendar.totalContributions, selectedYear)}
              </p>
              <div className="flex shrink-0 items-center gap-1.5" aria-label={t.intensity}>
                <span>{t.less}</span>
                {LEVEL_CLASSES.map((className, index) => (
                  <span key={index} className={`h-2.5 w-2.5 rounded-[2px] ${className}`} />
                ))}
                <span>{t.more}</span>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="mt-4">
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium"
        >
          <span>{t.profile}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
