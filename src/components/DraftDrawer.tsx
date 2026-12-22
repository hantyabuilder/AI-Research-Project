import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  Database,
  Download,
  Paperclip,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { EvidenceFile, PaperSectionKey, PaperSections, ResearchPage } from "../types/research";
import type { Locale } from "../utils/i18n";
import { UI_TEXT } from "../utils/i18n";
import {
  PAPER_SECTION_KEYS,
  PAPER_SECTION_LABELS,
  assembleFullManuscript,
  countPopulatedSections,
} from "../utils/manuscript";
import { formatBytes, triggerFileDownload } from "../utils/storage";
import { MarkdownRenderer } from "./MarkdownRenderer";

export type ModalTab = "preview" | "sections" | "evidence";

interface DraftDrawerProps {
  isOpen: boolean;
  initialTab?: ModalTab;
  locale: Locale;
  page: ResearchPage;
  paperSections: PaperSections;
  evidenceStore: EvidenceFile[];
  onChangeSection: (key: PaperSectionKey, value: string) => void;
  onResetSections: () => void;
  onUploadEvidence: (files: File[]) => Promise<void>;
  onRemoveEvidence: (id: string) => void;
  onClose: () => void;
}

export function DraftDrawer({
  isOpen,
  initialTab = "preview",
  locale,
  page,
  paperSections,
  evidenceStore,
  onChangeSection,
  onResetSections,
  onUploadEvidence,
  onRemoveEvidence,
  onClose,
}: DraftDrawerProps) {
  const t = UI_TEXT[locale];
  const labels = PAPER_SECTION_LABELS[locale];
  const [tab, setTab] = useState<ModalTab>(initialTab);
  const [copied, setCopied] = useState(false);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTab(initialTab);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, initialTab, onClose]);

  const assembledMarkdown = useMemo(
    () => assembleFullManuscript(paperSections, page, locale),
    [paperSections, page, locale]
  );

  const wordCount = useMemo(
    () => (assembledMarkdown.trim() ? assembledMarkdown.trim().split(/\s+/).length : 0),
    [assembledMarkdown]
  );

  const populatedCount = useMemo(
    () => countPopulatedSections(paperSections),
    [paperSections]
  );

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(assembledMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownload = () => {
    const safeSlug = page.slug || page.shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    triggerFileDownload(
      assembledMarkdown,
      `${page.group}-${page.number}-${safeSlug}.md`,
      "text/markdown;charset=utf-8"
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.draftTitlePrefix}
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#12161D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-sky-400 tabular-nums">
              {t.draftTitlePrefix} · {page.path} · {populatedCount}/8
            </p>
            <h2 className="mt-1 truncate text-base font-semibold text-slate-100">
              {paperSections.title.trim() || page.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.draftCloseAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Toolbar Tabs + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-2.5">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#0B0D11] p-1">
            <button
              type="button"
              onClick={() => setTab("preview")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === "preview"
                  ? "bg-[#1A202B] text-slate-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {t.draftPreviewTab}
            </button>
            <button
              type="button"
              onClick={() => setTab("sections")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === "sections"
                  ? "bg-[#1A202B] text-slate-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {t.draftSectionsTab} ({populatedCount}/8)
            </button>
            <button
              type="button"
              onClick={() => setTab("evidence")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === "evidence"
                  ? "bg-[#1A202B] text-slate-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {t.draftEvidenceTab} ({evidenceStore.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tab !== "evidence" && (
              <button
                type="button"
                onClick={onResetSections}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.draftResetTemplate}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-200 transition-colors hover:bg-white/[0.06]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.draftCopy}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-slate-950 transition-colors hover:bg-sky-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.draftDownloadMd}</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-[#0B0D11]/55">
          {tab === "preview" && (
            <div className="mx-auto max-w-3xl px-6 py-7">
              <MarkdownRenderer
                content={assembledMarkdown}
                copyLabel={t.copyCodeBtn}
                copiedLabel={t.copiedBtn}
              />
            </div>
          )}

          {tab === "sections" && (
            <div className="mx-auto max-w-4xl space-y-5 px-5 py-6">
              {PAPER_SECTION_KEYS.map((key) => {
                const value = paperSections[key];
                const isFilled = value.trim().length > 0;
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-white/[0.08] bg-[#12161D] p-4"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <label
                        htmlFor={`section-${key}`}
                        className="text-xs font-semibold text-slate-100"
                      >
                        {labels[key]}{" "}
                        <span className="ml-1 font-mono text-[11px] font-normal text-slate-500">
                          {key}
                        </span>
                      </label>
                      <span
                        className={`font-mono text-[11px] ${
                          isFilled ? "text-emerald-300" : "text-slate-500"
                        }`}
                      >
                        {isFilled ? t.sectionDrafted : t.sectionEmpty}
                      </span>
                    </div>
                    {key === "title" ? (
                      <input
                        id={`section-${key}`}
                        type="text"
                        value={value}
                        onChange={(e) => onChangeSection(key, e.target.value)}
                        className="w-full rounded-lg border border-white/[0.1] bg-[#0B0D11] px-3 py-2 text-sm text-slate-100 focus:border-sky-400/60 focus:outline-none"
                      />
                    ) : (
                      <textarea
                        id={`section-${key}`}
                        value={value}
                        onChange={(e) => onChangeSection(key, e.target.value)}
                        rows={key === "abstract" || key === "conclusion" ? 5 : 8}
                        placeholder={t.sectionEmptyPlaceholder}
                        spellCheck={false}
                        className="w-full resize-y rounded-lg border border-white/[0.1] bg-[#0B0D11] px-3 py-2.5 font-mono text-xs leading-relaxed text-slate-200 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === "evidence" && (
            <div className="mx-auto max-w-4xl space-y-4 px-5 py-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-500/20 bg-sky-500/[0.06] px-4 py-3 text-xs text-slate-300">
                <p className="max-w-2xl leading-relaxed">{t.evidenceHintBanner}</p>
                <button
                  type="button"
                  onClick={() => uploadInputRef.current?.click()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>{t.evidenceUploadBtn}</span>
                </button>
                <input
                  ref={uploadInputRef}
                  type="file"
                  accept=".txt,.md,.csv,.jsonl"
                  multiple
                  onChange={async (e) => {
                    const files = Array.from(e.target.files ?? []);
                    e.target.value = "";
                    if (files.length > 0) await onUploadEvidence(files);
                  }}
                  className="hidden"
                />
              </div>

              {evidenceStore.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-[#12161D] px-6 py-16 text-center">
                  <Database className="mb-3 h-8 w-8 text-slate-500" />
                  <p className="text-sm font-medium text-slate-200">
                    {t.evidenceEmptyTitle}
                  </p>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
                    {t.evidenceEmptyDesc}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {evidenceStore.map((file) => (
                    <div
                      key={file.id}
                      className="rounded-xl border border-white/[0.08] bg-[#12161D] p-4"
                    >
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <Paperclip className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                          <span className="truncate font-mono text-xs font-medium text-slate-100">
                            {file.name}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-slate-500">
                            {formatBytes(file.size)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveEvidence(file.id)}
                          aria-label={`${t.evidenceDeleteAria} ${file.name}`}
                          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <pre className="max-h-40 overflow-auto rounded-lg border border-white/[0.06] bg-[#0B0D11] p-3 font-mono text-[11px] leading-relaxed text-slate-300">
                        {file.content.slice(0, 1200)}
                        {file.content.length > 1200 ? "\n..." : ""}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-5 py-2.5 text-xs text-slate-400">
          <span className="font-mono tabular-nums">
            {wordCount} {t.draftWordsSuffix} · {populatedCount}/8 · {evidenceStore.length} evidence
          </span>
          <span>{t.draftAutoSaved(page.number)}</span>
        </div>
      </div>
    </div>
  );
}
