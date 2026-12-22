import { RESEARCH_PAGES } from "../data/pages";
import type {
  BackupPayload,
  ChatMessage,
  EvidenceFile,
  LabSettings,
  PageRecord,
  PaperSections,
  ResearchPage,
} from "../types/research";
import type { Locale } from "./i18n";
import {
  assembleFullManuscript,
  countPopulatedSections,
  createEmptyPaperSections,
  hasManuscriptBody,
  normalizePaperSections,
} from "./manuscript";

const PAGE_STORAGE_PREFIX = "os_ai_lab:";
const LEGACY_PAGE_STORAGE_PREFIX = "g1_lab_page_";
const SETTINGS_STORAGE_KEY = "g1_lab_settings_v1";

export const DEFAULT_SETTINGS: LabSettings = {
  providerMode: "server_gemini",
  geminiModel: "gemini-2.5-flash",
  customGeminiKey: "",
  localBaseUrl: "http://localhost:8080/v1",
  localModel: "default",
  localApiKey: "",
};

function safeStorageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function buildDefaultDraft(page: ResearchPage, locale: Locale = "en"): string {
  return assembleFullManuscript(createEmptyPaperSections(page), page, locale);
}

export function getPageStorageKey(pageId: string): string {
  const page = RESEARCH_PAGES.find((p) => p.id === pageId);
  if (page) {
    return `${PAGE_STORAGE_PREFIX}${page.path}`;
  }
  return `${PAGE_STORAGE_PREFIX}${pageId}`;
}

function normalizeEvidenceList(raw: unknown): EvidenceFile[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is EvidenceFile =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as EvidenceFile).name === "string" &&
        typeof (item as EvidenceFile).content === "string"
    )
    .map((item) => ({
      id:
        typeof item.id === "string" && item.id
          ? item.id
          : `ev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: item.name,
      size: typeof item.size === "number" ? item.size : item.content.length,
      mimeType:
        typeof item.mimeType === "string" && item.mimeType
          ? item.mimeType
          : "text/plain",
      content: item.content,
      addedAt:
        typeof item.addedAt === "string" && item.addedAt
          ? item.addedAt
          : new Date().toISOString(),
    }));
}

function normalizeChatHistory(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (m): m is ChatMessage =>
      Boolean(m) &&
      typeof m === "object" &&
      ((m as ChatMessage).role === "user" ||
        (m as ChatMessage).role === "assistant") &&
      typeof (m as ChatMessage).content === "string"
  );
}

export function loadPageRecord(pageId: string, _locale: Locale = "en"): PageRecord {
  const page = RESEARCH_PAGES.find((p) => p.id === pageId) ?? RESEARCH_PAGES[0];
  const raw =
    safeStorageGet(getPageStorageKey(page.id)) ??
    safeStorageGet(`${LEGACY_PAGE_STORAGE_PREFIX}${page.id}`);

  if (!raw) {
    return {
      pageId: page.id,
      chatHistory: [],
      paperSections: createEmptyPaperSections(page),
      evidenceStore: [],
      updatedAt: "",
    };
  }

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const chatHistory = normalizeChatHistory(
      Array.isArray(parsed.chatHistory) ? parsed.chatHistory : parsed.messages
    );
    const paperSections: PaperSections = normalizePaperSections(
      parsed.paperSections,
      page
    );
    // Migrate legacy `draft` text gracefully into introduction if paperSections was empty
    if (
      !hasManuscriptBody(paperSections) &&
      typeof parsed.draft === "string" &&
      parsed.draft.trim().length > 0 &&
      !parsed.draft.includes("Use the **Save to Research Draft** button") &&
      !parsed.draft.includes("Gunakan tombol **Simpan ke Draf Kajian**")
    ) {
      paperSections.introduction = parsed.draft.trim();
    }
    const evidenceStore = normalizeEvidenceList(parsed.evidenceStore);

    return {
      pageId: page.id,
      chatHistory,
      paperSections,
      evidenceStore,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
    };
  } catch {
    return {
      pageId: page.id,
      chatHistory: [],
      paperSections: createEmptyPaperSections(page),
      evidenceStore: [],
      updatedAt: "",
    };
  }
}

export function savePageRecord(record: PageRecord): boolean {
  const payload: PageRecord = {
    pageId: record.pageId,
    chatHistory: record.chatHistory,
    paperSections: record.paperSections,
    evidenceStore: record.evidenceStore,
    updatedAt: new Date().toISOString(),
  };
  return safeStorageSet(getPageStorageKey(record.pageId), JSON.stringify(payload));
}

export function getAllPagesSummary(): Record<
  string,
  {
    messageCount: number;
    hasCustomDraft: boolean;
    sectionCount: number;
    evidenceCount: number;
    updatedAt: string;
  }
> {
  const summary: Record<
    string,
    {
      messageCount: number;
      hasCustomDraft: boolean;
      sectionCount: number;
      evidenceCount: number;
      updatedAt: string;
    }
  > = {};

  for (const page of RESEARCH_PAGES) {
    const rec = loadPageRecord(page.id, "en");
    summary[page.id] = {
      messageCount: rec.chatHistory.filter((m) => m.role === "user").length,
      hasCustomDraft: hasManuscriptBody(rec.paperSections),
      sectionCount: countPopulatedSections(rec.paperSections),
      evidenceCount: rec.evidenceStore.length,
      updatedAt: rec.updatedAt,
    };
  }
  return summary;
}

export function loadSettings(): LabSettings {
  const raw = safeStorageGet(SETTINGS_STORAGE_KEY);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as Partial<LabSettings>;
    return {
      providerMode:
        parsed.providerMode === "custom_gemini" ||
        parsed.providerMode === "local_openai" ||
        parsed.providerMode === "server_gemini"
          ? parsed.providerMode
          : "server_gemini",
      geminiModel:
        typeof parsed.geminiModel === "string" && parsed.geminiModel.trim()
          ? parsed.geminiModel.trim()
          : DEFAULT_SETTINGS.geminiModel,
      customGeminiKey:
        typeof parsed.customGeminiKey === "string" ? parsed.customGeminiKey : "",
      localBaseUrl:
        typeof parsed.localBaseUrl === "string" && parsed.localBaseUrl.trim()
          ? parsed.localBaseUrl.trim()
          : DEFAULT_SETTINGS.localBaseUrl,
      localModel:
        typeof parsed.localModel === "string" && parsed.localModel.trim()
          ? parsed.localModel.trim()
          : DEFAULT_SETTINGS.localModel,
      localApiKey: typeof parsed.localApiKey === "string" ? parsed.localApiKey : "",
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: LabSettings): boolean {
  return safeStorageSet(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

export function buildAllPagesBackup(): BackupPayload {
  const pages: Record<string, PageRecord> = {};
  for (const page of RESEARCH_PAGES) {
    pages[page.id] = loadPageRecord(page.id);
  }
  return {
    schemaVersion: 2,
    app: "OpenResearch Multi-Agent Lab",
    exportedAt: new Date().toISOString(),
    pages,
  };
}

export function importAllPagesBackup(rawJson: string): {
  ok: boolean;
  importedCount: number;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawJson) as {
      pages?: Record<string, Record<string, unknown>>;
    };
    if (!parsed || typeof parsed !== "object" || !parsed.pages || typeof parsed.pages !== "object") {
      return {
        ok: false,
        importedCount: 0,
        error: "Invalid backup file format. Ensure it was generated from the JSON export.",
      };
    }

    const validIds = new Set(RESEARCH_PAGES.map((p) => p.id));
    let importedCount = 0;

    for (const [pageId, rawRec] of Object.entries(parsed.pages)) {
      if (!validIds.has(pageId) || !rawRec || typeof rawRec !== "object") continue;
      const page = RESEARCH_PAGES.find((p) => p.id === pageId)!;
      const chatHistory = normalizeChatHistory(
        Array.isArray(rawRec.chatHistory) ? rawRec.chatHistory : rawRec.messages
      );
      const paperSections = normalizePaperSections(rawRec.paperSections, page);
      if (
        !hasManuscriptBody(paperSections) &&
        typeof rawRec.draft === "string" &&
        rawRec.draft.trim().length > 0
      ) {
        paperSections.introduction = rawRec.draft.trim();
      }
      const evidenceStore = normalizeEvidenceList(rawRec.evidenceStore);

      savePageRecord({
        pageId,
        chatHistory,
        paperSections,
        evidenceStore,
        updatedAt:
          typeof rawRec.updatedAt === "string"
            ? rawRec.updatedAt
            : new Date().toISOString(),
      });
      importedCount++;
    }

    if (importedCount === 0) {
      return {
        ok: false,
        importedCount: 0,
        error: "No matching project entries (page_01 – page_120) were found in the backup file.",
      };
    }

    return { ok: true, importedCount };
  } catch {
    return {
      ok: false,
      importedCount: 0,
      error: "Unable to parse the JSON file. Check whether the file is corrupted or truncated.",
    };
  }
}

export function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
