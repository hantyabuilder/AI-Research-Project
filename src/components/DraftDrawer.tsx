import { useEffect, useState } from "react";
import { Check, Copy, Download, RotateCcw, X } from "lucide-react";
import type { ResearchPage } from "../types/research";
import { buildDefaultDraft, triggerFileDownload } from "../utils/storage";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface DraftDrawerProps {
  isOpen: boolean;
  page: ResearchPage;
  draft: string;
  onChangeDraft: (nextDraft: string) => void;
  onClose: () => void;
}

type ViewTab = "preview" | "edit";

export function DraftDrawer({
  isOpen,
  page,
  draft,
  onChangeDraft,
  onClose,
}: DraftDrawerProps) {
  const [tab, setTab] = useState<ViewTab>("preview");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownload = () => {
    const safeSlug = page.shortTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    triggerFileDownload(
      draft,
      `group1-${page.number}-${safeSlug || "kajian"}.md`,
      "text/markdown;charset=utf-8"
    );
  };

  const handleResetTemplate = () => {
    const defaultText = buildDefaultDraft(page);
    if (draft.trim() === defaultText.trim()) return;
    onChangeDraft(defaultText);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau dan Unduh Draf Kajian"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-4xl flex-col border-l border-white/[0.1] bg-[#12161D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-sky-400 tabular-nums">
              Draf Kajian {page.number} · {page.id}
            </p>
            <h2 className="mt-1 truncate text-base font-semibold text-slate-100">
              {page.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel draf"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-2.5">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#0B0D11] p-1">
            <button
              type="button"
              onClick={() => setTab("preview")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === "preview"
                  ? "bg-[#1A202B] text-slate-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Pratinjau
            </button>
            <button
              type="button"
              onClick={() => setTab("edit")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === "edit"
                  ? "bg-[#1A202B] text-slate-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Edit Markdown
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetTemplate}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Template</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-200 transition-colors hover:bg-white/[0.06]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-slate-950 transition-colors hover:bg-sky-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh .md</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {tab === "preview" ? (
            <div className="mx-auto max-w-3xl px-6 py-7">
              <MarkdownRenderer content={draft} />
            </div>
          ) : (
            <textarea
              value={draft}
              onChange={(e) => onChangeDraft(e.target.value)}
              spellCheck={false}
              aria-label="Editor Markdown draf kajian"
              className="h-full w-full resize-none bg-[#0B0D11] p-6 font-mono text-sm leading-relaxed text-slate-200 focus:outline-none"
            />
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-2.5 text-xs text-slate-400">
          <span className="font-mono tabular-nums">{wordCount} kata</span>
          <span>Tersimpan otomatis di penyimpanan lokal browser untuk halaman {page.number}</span>
        </div>
      </div>
    </div>
  );
}
