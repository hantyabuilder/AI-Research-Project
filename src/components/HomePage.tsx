import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, Settings } from "lucide-react";
import { RESEARCH_PAGES } from "../data/pages";
import type { LabSettings } from "../types/research";
import {
  getAllPagesSummary,
  loadSettings,
  saveSettings,
} from "../utils/storage";
import { checkServerHealth } from "../utils/chatClient";
import { SettingsModal } from "./SettingsModal";

export function HomePage() {
  const [query, setQuery] = useState("");
  const [settings, setSettings] = useState<LabSettings>(() => loadSettings());
  const [hasServerKey, setHasServerKey] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [summaries, setSummaries] = useState(() => getAllPagesSummary());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    checkServerHealth().then((health) => {
      setHasServerKey(health.hasServerKey);
    });
    const refresh = () => setSummaries(getAllPagesSummary());
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RESEARCH_PAGES;
    return RESEARCH_PAGES.filter(
      (p) =>
        p.number.includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSaveSettings = (next: LabSettings) => {
    setSettings(next);
    saveSettings(next);
    showToast("Pengaturan berhasil disimpan.");
  };

  const handleBackupImported = () => {
    setSummaries(getAllPagesSummary());
    showToast("Backup 20 proyek berhasil dipulihkan.");
  };

  return (
    <div className="min-h-dvh bg-[#0B0D11] text-[#E2E8F0]">
      {/* Clean Top Bar */}
      <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#12161D]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a
            href="/index.html"
            className="text-base font-semibold tracking-tight whitespace-nowrap shrink-0 text-slate-100 hover:text-white sm:text-lg"
          >
            Open-Source AI Research Lab
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0B0D11] px-3 text-xs font-medium whitespace-nowrap text-slate-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
            >
              <Settings className="h-3.5 w-3.5 text-sky-400" />
              <span className="hidden sm:inline">Pengaturan API Key / Localhost</span>
              <span className="sm:hidden">Pengaturan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Directory Content */}
      <main className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
        <section className="mb-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span>Direktori Katalog</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-sky-400">20 Proyek Mandiri</span>
            <span aria-hidden="true">·</span>
            <span>4 Agen Spesialis</span>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl leading-[1.18]">
            Open-Source AI Research Lab
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Pilih salah satu proyek riset di bawah ini untuk membuka halaman kajian mandirinya dengan antarmuka chatbox AI layar penuh bersama{" "}
            <span className="text-slate-200">@ArsitekTeori</span>,{" "}
            <span className="text-slate-200">@InsinyurSistem</span>,{" "}
            <span className="text-slate-200">@DesainerEksperimen</span>, dan{" "}
            <span className="text-slate-200">@PenulisNaskah</span>. Riwayat obrolan dan draf Markdown tersimpan terpisah berdasarkan URL masing-masing halaman.
          </p>
        </section>

        {/* Search & Filter Row */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul proyek, nomor (01–20), atau domain..."
              aria-label="Cari proyek riset"
              className="w-full rounded-xl border border-white/[0.09] bg-[#12161D] py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
            />
          </div>

          <p className="text-xs font-mono tabular-nums text-slate-400">
            Menampilkan {filteredPages.length} dari {RESEARCH_PAGES.length} proyek
          </p>
        </div>

        {/* 20 Standalone Project Cards Grid */}
        {filteredPages.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#12161D] px-6 py-16 text-center">
            <p className="text-sm text-slate-300">
              Tidak ada proyek riset yang cocok dengan pencarian &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 inline-flex items-center rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.06]"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredPages.map((page) => {
              const info = summaries[page.id];
              const msgCount = info?.messageCount ?? 0;

              return (
                <article
                  key={page.id}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#12161D] p-5 transition-colors hover:border-sky-400/40 hover:bg-[#151A23]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                      <span className="font-mono font-semibold tabular-nums text-sky-400">
                        {page.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{page.domain}</span>
                    </div>

                    <h2 className="mt-2.5 text-[15px] font-semibold leading-snug text-slate-100">
                      {page.title}
                    </h2>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                      {page.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <div className="min-w-0 truncate font-mono text-[11px] text-slate-500">
                      {msgCount > 0 ? (
                        <span className="text-sky-300/90 tabular-nums">
                          {msgCount} tanya{info?.hasCustomDraft ? " · Draf" : ""}
                        </span>
                      ) : info?.hasCustomDraft ? (
                        <span className="text-emerald-300/90">Draf tersimpan</span>
                      ) : (
                        <span>{page.path}</span>
                      )}
                    </div>

                    <a
                      href={page.path}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-sky-300 transition-colors hover:bg-sky-500 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                    >
                      <span>Buka Ruang Kajian</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-white/[0.07] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>Open-Source AI Research Lab</span>
          <span>Mendukung Gemini API dan Endpoint Lokal (llama.cpp / Ollama)</span>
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
