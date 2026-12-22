import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, Settings } from "lucide-react";
import { RESEARCH_GROUPS, getTeamHandlesText } from "../data/agents";
import {
  GROUP1_PAGES,
  GROUP2_PAGES,
  GROUP3_PAGES,
  GROUP4_PAGES,
  GROUP5_PAGES,
  GROUP6_PAGES,
  GROUP7_PAGES,
  RESEARCH_PAGES,
} from "../data/pages";
import { getLocalizedPage } from "../data/localizePage";
import type { LabSettings, ResearchGroupId, ResearchPage } from "../types/research";
import {
  getAllPagesSummary,
  loadSettings,
  saveSettings,
} from "../utils/storage";
import { checkServerHealth } from "../utils/chatClient";
import { UI_TEXT, loadLocale, saveLocale, type Locale } from "../utils/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { SettingsModal } from "./SettingsModal";

type CategoryTab = "all" | ResearchGroupId;

const GROUP_STYLES: Record<
  ResearchGroupId,
  {
    hoverBorder: string;
    numberText: string;
    metaText: string;
    ctaClass: string;
    activeTabClass: string;
  }
> = {
  group1: {
    hoverBorder: "hover:border-sky-400/40",
    numberText: "text-sky-400",
    metaText: "text-sky-300/90",
    ctaClass:
      "bg-sky-500/15 text-sky-300 hover:bg-sky-500 hover:text-slate-950 focus-visible:ring-sky-400/60",
    activeTabClass: "bg-sky-500/20 text-sky-200",
  },
  group2: {
    hoverBorder: "hover:border-rose-400/40",
    numberText: "text-rose-300",
    metaText: "text-rose-300/90",
    ctaClass:
      "bg-rose-500/15 text-rose-200 hover:bg-rose-400 hover:text-slate-950 focus-visible:ring-rose-400/60",
    activeTabClass: "bg-rose-500/20 text-rose-200",
  },
  group3: {
    hoverBorder: "hover:border-emerald-400/40",
    numberText: "text-emerald-300",
    metaText: "text-emerald-300/90",
    ctaClass:
      "bg-emerald-500/15 text-emerald-200 hover:bg-emerald-400 hover:text-slate-950 focus-visible:ring-emerald-400/60",
    activeTabClass: "bg-emerald-500/20 text-emerald-200",
  },
  group4: {
    hoverBorder: "hover:border-violet-400/40",
    numberText: "text-violet-300",
    metaText: "text-violet-300/90",
    ctaClass:
      "bg-violet-500/15 text-violet-200 hover:bg-violet-400 hover:text-slate-950 focus-visible:ring-violet-400/60",
    activeTabClass: "bg-violet-500/20 text-violet-200",
  },
  group5: {
    hoverBorder: "hover:border-amber-400/40",
    numberText: "text-amber-300",
    metaText: "text-amber-300/90",
    ctaClass:
      "bg-amber-500/15 text-amber-200 hover:bg-amber-400 hover:text-slate-950 focus-visible:ring-amber-400/60",
    activeTabClass: "bg-amber-500/20 text-amber-200",
  },
  group6: {
    hoverBorder: "hover:border-teal-400/40",
    numberText: "text-teal-300",
    metaText: "text-teal-300/90",
    ctaClass:
      "bg-teal-500/15 text-teal-200 hover:bg-teal-400 hover:text-slate-950 focus-visible:ring-teal-400/60",
    activeTabClass: "bg-teal-500/20 text-teal-200",
  },
  group7: {
    hoverBorder: "hover:border-indigo-400/40",
    numberText: "text-indigo-300",
    metaText: "text-indigo-300/90",
    ctaClass:
      "bg-indigo-500/15 text-indigo-200 hover:bg-indigo-400 hover:text-slate-950 focus-visible:ring-indigo-400/60",
    activeTabClass: "bg-indigo-500/20 text-indigo-200",
  },
};

const GROUP_PAGES_LIST: Array<{ id: ResearchGroupId; pages: ResearchPage[] }> = [
  { id: "group1", pages: GROUP1_PAGES },
  { id: "group2", pages: GROUP2_PAGES },
  { id: "group3", pages: GROUP3_PAGES },
  { id: "group4", pages: GROUP4_PAGES },
  { id: "group5", pages: GROUP5_PAGES },
  { id: "group6", pages: GROUP6_PAGES },
  { id: "group7", pages: GROUP7_PAGES },
];

export function HomePage() {
  const [locale, setLocale] = useState<Locale>(() => loadLocale());
  const t = UI_TEXT[locale];

  const [activeTab, setActiveTab] = useState<CategoryTab>("all");
  const [query, setQuery] = useState("");
  const [settings, setSettings] = useState<LabSettings>(() => loadSettings());
  const [hasServerKey, setHasServerKey] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [summaries, setSummaries] = useState(() => getAllPagesSummary());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    checkServerHealth().then((health) => {
      setHasServerKey(health.hasServerKey);
    });
    const refresh = () => {
      setSummaries(getAllPagesSummary());
      setLocale(loadLocale());
    };
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const handleChangeLocale = (next: Locale) => {
    setLocale(next);
    saveLocale(next);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const matchQuery = (page: ResearchPage, rawQuery: string): boolean => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;
    const localized = getLocalizedPage(page, locale);
    const groupInfo = RESEARCH_GROUPS[page.group];
    return (
      page.number.includes(q) ||
      page.title.toLowerCase().includes(q) ||
      page.domain.toLowerCase().includes(q) ||
      localized.summary.toLowerCase().includes(q) ||
      page.summary.toLowerCase().includes(q) ||
      page.slug.toLowerCase().includes(q) ||
      groupInfo.label.toLowerCase().includes(q) ||
      groupInfo.shortLabel.toLowerCase().includes(q)
    );
  };

  const filteredGroups = useMemo(
    () =>
      GROUP_PAGES_LIST.map(({ id, pages }) => ({
        id,
        pages:
          activeTab !== "all" && activeTab !== id
            ? []
            : pages.filter((p) => matchQuery(p, query)),
      })),
    [activeTab, query, locale]
  );

  const totalVisible = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.pages.length, 0),
    [filteredGroups]
  );

  const handleSaveSettings = (next: LabSettings) => {
    setSettings(next);
    saveSettings(next);
    showToast(t.toastSettingsSaved);
  };

  const handleBackupImported = () => {
    setSummaries(getAllPagesSummary());
    showToast(t.toastBackupRestored);
  };

  const renderProjectCard = (page: ResearchPage) => {
    const localized = getLocalizedPage(page, locale);
    const info = summaries[page.id];
    const msgCount = info?.messageCount ?? 0;
    const style = GROUP_STYLES[page.group];

    return (
      <article
        key={page.id}
        className={`group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#12161D] p-5 transition-colors hover:bg-[#151A23] ${style.hoverBorder}`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
            <span className={`font-mono font-semibold tabular-nums ${style.numberText}`}>
              {page.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{page.domain}</span>
          </div>

          <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-slate-100">
            {page.title}
          </h3>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
            {localized.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <div className="min-w-0 truncate font-mono text-[11px] text-slate-500">
            {msgCount > 0 || info?.hasCustomDraft || (info?.evidenceCount ?? 0) > 0 ? (
              <span className={`tabular-nums ${style.metaText}`}>
                {msgCount > 0 ? `${msgCount} ${t.questionsSuffix}` : ""}
                {info?.hasCustomDraft
                  ? `${msgCount > 0 ? " · " : ""}${t.sectionsRatio(info.sectionCount, 8)}`
                  : ""}
                {(info?.evidenceCount ?? 0) > 0
                  ? `${msgCount > 0 || info?.hasCustomDraft ? " · " : ""}${t.evidenceCount(info.evidenceCount)}`
                  : ""}
              </span>
            ) : (
              <span>{page.path}</span>
            )}
          </div>

          <a
            href={page.path}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 ${style.ctaClass}`}
          >
            <span>{t.openWorkspace}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-dvh bg-[#0B0D11] text-[#E2E8F0]">
      {/* Clean Top Bar */}
      <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#12161D]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="/index.html"
            className="text-base font-semibold tracking-tight whitespace-nowrap shrink-0 text-slate-100 hover:text-white sm:text-lg"
          >
            {t.brandName}
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageToggle locale={locale} onChange={handleChangeLocale} />
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0B0D11] px-3 text-xs font-medium whitespace-nowrap text-slate-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
            >
              <Settings className="h-3.5 w-3.5 text-sky-400" />
              <span className="hidden sm:inline">{t.settingsFull}</span>
              <span className="sm:hidden">{t.settingsShort}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Directory Content */}
      <main className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
        <section className="mb-9 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span>{t.directoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-sky-400">
              {RESEARCH_PAGES.length} {t.projectsUnit}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.categoriesUnit}</span>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl leading-[1.18]">
            {t.brandName}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {t.homeIntro}
          </p>
        </section>

        {/* Category Tabs + Cross-Category Search */}
        <div className="mb-10 flex flex-col gap-3.5 border-b border-white/[0.08] pb-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchAriaLabel}
                className="w-full rounded-xl border border-white/[0.09] bg-[#12161D] py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
              <span className="font-mono tabular-nums text-slate-200">
                {totalVisible} / {RESEARCH_PAGES.length}
              </span>
              <span>{t.projectsWord}</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={t.categoriesUnit}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.07] bg-[#12161D] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === "all"
                  ? "bg-white/[0.1] text-slate-50"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {t.allCategoriesTab}{" "}
              <span className="ml-1 font-mono tabular-nums text-slate-400">
                ({RESEARCH_PAGES.length})
              </span>
            </button>

            {GROUP_PAGES_LIST.map(({ id, pages }) => {
              const info = RESEARCH_GROUPS[id];
              const style = GROUP_STYLES[id];
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === id}
                  onClick={() => setActiveTab(id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    activeTab === id
                      ? style.activeTabClass
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {info.shortLabel}: {info.label}{" "}
                  <span className="ml-1 font-mono tabular-nums opacity-80">
                    ({pages.length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        {query.trim() && (
          <div className="mb-6 flex items-center justify-between gap-3 text-xs text-slate-400">
            <span className="font-mono tabular-nums">
              {t.foundPrefix} {totalVisible} {t.ofWord} {RESEARCH_PAGES.length}{" "}
              {t.projectsWord} {t.forWord} &ldquo;{query.trim()}&rdquo;
            </span>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-sky-400 hover:text-sky-300"
            >
              {t.resetSearch}
            </button>
          </div>
        )}

        {/* Empty State */}
        {totalVisible === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#12161D] px-6 py-16 text-center">
            <p className="text-sm text-slate-300">
              {t.noResults} &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTab("all");
              }}
              className="mt-4 inline-flex items-center rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.06]"
            >
              {t.showAllProjects}
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {filteredGroups.map(({ id, pages }) => {
              if (pages.length === 0) return null;
              const info = RESEARCH_GROUPS[id];
              const style = GROUP_STYLES[id];
              return (
                <section key={id} aria-labelledby={`${id}-heading`}>
                  <div className="mb-6 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className={`font-mono text-xs tabular-nums ${style.numberText}`}>
                        {info.shortLabel} · {pages.length} {t.projectsWord}
                      </p>
                      <h2
                        id={`${id}-heading`}
                        className="mt-1 text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl"
                      >
                        {info.label}
                      </h2>
                      <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {info.description[locale]}{" "}
                        {t.agentTeamPrefix} {getTeamHandlesText(id, locale)}.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {pages.map(renderProjectCard)}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-white/[0.07] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>{t.footerHomeLeft}</span>
          <span>{t.footerHomeRight}</span>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/[0.12] bg-[#181E29] px-4 py-2 text-xs font-medium text-slate-100 shadow-xl"
        >
          {toast}
        </div>
      )}

      <SettingsModal
        isOpen={isSettingsOpen}
        locale={locale}
        settings={settings}
        hasServerKey={hasServerKey}
        showClearPage={false}
        onSaveSettings={handleSaveSettings}
        onBackupImported={handleBackupImported}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
