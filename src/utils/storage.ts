import { RESEARCH_PAGES } from "../data/pages";
import type {
  BackupPayload,
  ChatMessage,
  LabSettings,
  PageRecord,
  ResearchPage,
} from "../types/research";

const PAGE_STORAGE_PREFIX = "os_ai_lab:";
const LEGACY_PAGE_STORAGE_PREFIX = "g1_lab_page_";
const SETTINGS_STORAGE_KEY = "g1_lab_settings_v1";

export const DEFAULT_SETTINGS: LabSettings = {
  providerMode: "server_gemini",
  geminiModel: "gemini-helium",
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

export function buildDefaultDraft(page: ResearchPage): string {
  return `# Proyek ${page.number}: ${page.title}

- **Laboratorium:** Open-Source AI Research Lab
- **Domain Fokus:** ${page.domain}
- **Halaman URL:** \`${page.path}\`

## Ringkasan Ruang Lingkup
${page.summary}

## Catatan & Draf Naskah
*Gunakan tombol **Simpan ke Draf Kajian** pada balasan agen untuk menambahkan rumus, protokol eksperimen, skrip benchmark, atau draf paper ke dokumen ini.*
`;
}

export function getPageStorageKey(pageId: string): string {
  const page = RESEARCH_PAGES.find((p) => p.id === pageId);
  if (page) {
    return `${PAGE_STORAGE_PREFIX}${page.path}`;
  }
  return `${PAGE_STORAGE_PREFIX}${pageId}`;
}

export function loadPageRecord(pageId: string): PageRecord {
  const page = RESEARCH_PAGES.find((p) => p.id === pageId) ?? RESEARCH_PAGES[0];
  const raw =
    safeStorageGet(getPageStorageKey(page.id)) ??
    safeStorageGet(`${LEGACY_PAGE_STORAGE_PREFIX}${page.id}`);

  if (!raw) {
    return {
      pageId: page.id,
      messages: [],
      draft: buildDefaultDraft(page),
      updatedAt: "",
    };
  }

  try {
    const parsed = JSON.parse(raw) as Partial<PageRecord>;
    const messages = Array.isArray(parsed.messages) ? parsed.messages : [];
    const draft =
      typeof parsed.draft === "string" && parsed.draft.length > 0
        ? parsed.draft
        : buildDefaultDraft(page);

    return {
      pageId: page.id,
      messages,
      draft,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
    };
  } catch {
    return {
      pageId: page.id,
      messages: [],
      draft: buildDefaultDraft(page),
      updatedAt: "",
    };
  }
}

export function savePageRecord(record: PageRecord): boolean {
  const payload: PageRecord = {
    ...record,
    updatedAt: new Date().toISOString(),
  };
  return safeStorageSet(getPageStorageKey(record.pageId), JSON.stringify(payload));
}

export function getAllPagesSummary(): Record<
  string,
  { messageCount: number; hasCustomDraft: boolean; updatedAt: string }
> {
  const summary: Record<
    string,
    { messageCount: number; hasCustomDraft: boolean; updatedAt: string }
  > = {};

  for (const page of RESEARCH_PAGES) {
    const rec = loadPageRecord(page.id);
    const defaultDraft = buildDefaultDraft(page);
    summary[page.id] = {
      messageCount: rec.messages.filter((m) => m.role === "user").length,
      hasCustomDraft: rec.draft.trim() !== defaultDraft.trim(),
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
    schemaVersion: 1,
    app: "Group 1 Research Lab",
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
    const parsed = JSON.parse(rawJson) as Partial<BackupPayload>;
    if (!parsed || typeof parsed !== "object" || !parsed.pages || typeof parsed.pages !== "object") {
      return {
        ok: false,
        importedCount: 0,
        error: "Format file backup tidak valid. Pastikan file berasal dari Ekspor Backup 20 Halaman.",
      };
    }

    const validIds = new Set(RESEARCH_PAGES.map((p) => p.id));
    let importedCount = 0;

    for (const [pageId, rawRec] of Object.entries(parsed.pages)) {
      if (!validIds.has(pageId) || !rawRec || typeof rawRec !== "object") continue;
      const page = RESEARCH_PAGES.find((p) => p.id === pageId)!;
      const messages = Array.isArray(rawRec.messages)
        ? (rawRec.messages.filter(
            (m: unknown) =>
              m &&
              typeof m === "object" &&
              ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
              typeof (m as ChatMessage).content === "string"
          ) as ChatMessage[])
        : [];
      const draft =
        typeof rawRec.draft === "string" && rawRec.draft.trim().length > 0
          ? rawRec.draft
          : buildDefaultDraft(page);

      savePageRecord({
        pageId,
        messages,
        draft,
        updatedAt: typeof rawRec.updatedAt === "string" ? rawRec.updatedAt : new Date().toISOString(),
      });
      importedCount++;
    }

    if (importedCount === 0) {
      return {
        ok: false,
        importedCount: 0,
        error: "Tidak ada data halaman (page_01 – page_20) yang cocok di dalam file backup.",
      };
    }

    return { ok: true, importedCount };
  } catch {
    return {
      ok: false,
      importedCount: 0,
      error: "File JSON tidak dapat dibaca. Periksa apakah file rusak atau terpotong.",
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
