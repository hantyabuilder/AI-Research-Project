export type Locale = "en" | "id";

const LOCALE_STORAGE_KEY = "os_ai_lab_locale";

export function loadLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Fallback to default English
  }
  return "en";
}

export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota errors
  }
  document.documentElement.lang = locale;
}

export interface UiStrings {
  brandName: string;
  // Home Page
  directoryLabel: string;
  projectsUnit: string;
  categoriesUnit: string;
  homeIntro: string;
  allCategoriesTab: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  foundPrefix: string;
  ofWord: string;
  projectsWord: string;
  forWord: string;
  resetSearch: string;
  noResults: string;
  showAllProjects: string;
  openWorkspace: string;
  savedDraftLabel: string;
  questionsSuffix: string;
  draftShort: string;
  sectionsRatio: (done: number, total: number) => string;
  evidenceCount: (count: number) => string;
  agentTeamPrefix: string;
  footerHomeLeft: string;
  footerHomeRight: string;
  // Header / Settings trigger
  settingsFull: string;
  settingsShort: string;
  backDirectory: string;
  backShort: string;
  selectAgentAria: string;
  viewDownloadDraft: string;
  draftSavedSr: string;
  // Workspace empty & thread
  projectLabel: string;
  researchTeam: string;
  starterPromptsTitle: string;
  starterPromptsAutoHint: string;
  starterPromptsSingleHint: (handle: string) => string;
  copyBtn: string;
  copiedBtn: string;
  copyCodeBtn: string;
  saveToDraft: string;
  savedToDraft: string;
  regenerate: string;
  generating: string;
  generationStopped: string;
  emptyResponseError: string;
  genericAiError: string;
  // Auto-Collab progress
  autoCollabRunning: string;
  autoCollabDone: string;
  autoCollabStopped: string;
  autoCollabStepLabel: (step: number, total: number) => string;
  autoCollabWaiting: string;
  autoCollabWorking: string;
  autoCollabCompleted: string;
  autoCollabFailed: string;
  updatedSectionsLabel: string;
  // Composer & Evidence Store
  attachTitle: string;
  attachAria: string;
  removeAttachmentAria: string;
  composerPlaceholder: (num: string, handle: string) => string;
  stopGenerationAria: string;
  sendMessageAria: string;
  attachmentsHint: string;
  evidenceStoredLabel: (count: number) => string;
  manageEvidenceBtn: string;
  storedPerUrl: string;
  unsupportedExtError: (name: string) => string;
  maxFileSizeError: (name: string) => string;
  readFileError: (name: string) => string;
  defaultAttachmentPrompt: (names: string, num: string) => string;
  // Provider labels
  providerLocal: (model: string) => string;
  providerCustomGemini: (model: string) => string;
  providerServerGemini: (model: string) => string;
  // Toasts
  toastSettingsSaved: string;
  toastBackupRestored: string;
  toastDraftAdded: (num: string) => string;
  toastEvidenceAdded: (count: number) => string;
  toastPageCleared: (num: string) => string;
  // Manuscript & Evidence Modal
  draftTitlePrefix: string;
  draftCloseAria: string;
  draftPreviewTab: string;
  draftSectionsTab: string;
  draftEvidenceTab: string;
  draftResetTemplate: string;
  draftCopy: string;
  draftDownloadMd: string;
  draftEditorAria: string;
  draftWordsSuffix: string;
  draftAutoSaved: (num: string) => string;
  sectionEmptyPlaceholder: string;
  sectionDrafted: string;
  sectionEmpty: string;
  evidenceEmptyTitle: string;
  evidenceEmptyDesc: string;
  evidenceUploadBtn: string;
  evidenceDeleteAria: string;
  evidenceHintBanner: string;
  // Settings Modal
  settingsTitle: string;
  settingsSubtitle: string;
  settingsCloseAria: string;
  aiProviderHeading: string;
  serverGeminiTitle: string;
  serverGeminiReady: string;
  serverGeminiNeedsKey: string;
  customGeminiTitle: string;
  customGeminiSub: string;
  localEndpointTitle: string;
  localEndpointSub: string;
  geminiModelLabel: string;
  customGeminiKeyLabel: string;
  customGeminiKeyPlaceholder: string;
  showKeyAria: string;
  hideKeyAria: string;
  customGeminiKeyNote: string;
  localUrlLabel: string;
  localModelLabel: string;
  localKeyLabel: string;
  localKeyPlaceholder: string;
  testConnectionBtn: string;
  ollamaHint: string;
  backupHeading: string;
  backupDesc: string;
  exportBackupBtn: string;
  importBackupBtn: string;
  backupExportOk: string;
  backupImportOk: (count: number) => string;
  backupImportFail: string;
  backupReadFail: string;
  clearPageHeading: (num: string) => string;
  clearPageDesc: string;
  clearPageBtn: string;
  cancelBtn: string;
  confirmDeleteBtn: string;
  saveSettingsBtn: string;
  draftContributionHeading: (handle: string, stamp: string) => string;
}

export const UI_TEXT: Record<Locale, UiStrings> = {
  en: {
    brandName: "OpenResearch Multi-Agent Lab",
    directoryLabel: "Catalog Directory",
    projectsUnit: "Standalone Projects",
    categoriesUnit: "7 Research Categories",
    homeIntro:
      "Select a category or search across all 140 projects to launch its full-screen multi-agent AI workspace. Each URL stores its own chatHistory, structured paperSections, and evidenceStore locally.",
    allCategoriesTab: "All Categories",
    searchPlaceholder: "Search across 140 research topics...",
    searchAriaLabel: "Search research projects across all 7 categories",
    foundPrefix: "Found",
    ofWord: "of",
    projectsWord: "projects",
    forWord: "for",
    resetSearch: "Reset search",
    noResults: "No research projects match your search for",
    showAllProjects: "Show All Projects",
    openWorkspace: "Open Workspace",
    savedDraftLabel: "Manuscript drafted",
    questionsSuffix: "prompts",
    draftShort: "Draft",
    sectionsRatio: (done, total) => `${done}/${total} sections`,
    evidenceCount: (count) => `${count} file${count === 1 ? "" : "s"}`,
    agentTeamPrefix: "Agent team:",
    footerHomeLeft: "OpenResearch Multi-Agent Lab · 140 Standalone Research Projects",
    footerHomeRight: "Supports Google Gemini API and Local OpenAI-Compatible Endpoints (llama.cpp / Ollama)",
    settingsFull: "API & Model Settings",
    settingsShort: "Settings",
    backDirectory: "Home Directory",
    backShort: "Home",
    selectAgentAria: "Select Target Agent",
    viewDownloadDraft: "View & Download Manuscript",
    draftSavedSr: "Manuscript contains drafted sections",
    projectLabel: "Project",
    researchTeam: "Multi-Agent Research Team",
    starterPromptsTitle: "Starter prompts (ready to execute)",
    starterPromptsAutoHint:
      "Auto-Collab is active: clicking any prompt runs all 4 specialist agents sequentially and updates paperSections automatically.",
    starterPromptsSingleHint: (handle) =>
      `Single specialist mode active: ${handle} will respond and update its assigned paperSections.`,
    copyBtn: "Copy",
    copiedBtn: "Copied",
    copyCodeBtn: "Copy code",
    saveToDraft: "Append to Notes",
    savedToDraft: "Saved",
    regenerate: "Regenerate",
    generating: "Drafting analysis...",
    generationStopped: "*Generation stopped by user.*",
    emptyResponseError:
      "The model did not return any text response. Please try sending your prompt again.",
    genericAiError: "An error occurred while communicating with the AI service.",
    autoCollabRunning: "Auto-Collab Pipeline Running (4 Sequential Agents)",
    autoCollabDone: "Auto-Collab Pipeline Completed (4/4 Agents)",
    autoCollabStopped: "Auto-Collab Pipeline Interrupted",
    autoCollabStepLabel: (step, total) => `Step ${step}/${total}`,
    autoCollabWaiting: "Queued",
    autoCollabWorking: "Running...",
    autoCollabCompleted: "Updated",
    autoCollabFailed: "Error",
    updatedSectionsLabel: "Updated paperSections:",
    attachTitle: "Attach evidence/data logs (.txt, .md, .csv, .jsonl) into this page's evidenceStore",
    attachAria: "Attach evidence file",
    removeAttachmentAria: "Remove file",
    composerPlaceholder: (num, handle) => `Instruct ${handle} on Project ${num}...`,
    stopGenerationAria: "Stop generation",
    sendMessageAria: "Send message",
    attachmentsHint: "evidenceStore:",
    evidenceStoredLabel: (count) => `${count} evidence file${count === 1 ? "" : "s"} active`,
    manageEvidenceBtn: "Manage",
    storedPerUrl: "Saved per URL",
    unsupportedExtError: (name) =>
      `File format "${name}" is not supported. Use .txt, .md, .csv, or .jsonl.`,
    maxFileSizeError: (name) =>
      `File "${name}" exceeds the 512 KB per-attachment limit.`,
    readFileError: (name) => `Failed to read file "${name}".`,
    defaultAttachmentPrompt: (names, num) =>
      `Analyze the attached evidence/data files (${names}) for Project ${num}, extract exact metrics into results_and_analysis, and update the manuscript.`,
    providerLocal: (model) => `Local Endpoint · ${model || "default"}`,
    providerCustomGemini: (model) => `Custom Gemini Key · ${model}`,
    providerServerGemini: (model) => `Server Gemini · ${model}`,
    toastSettingsSaved: "API & model settings saved.",
    toastBackupRestored: "All project backups restored.",
    toastDraftAdded: (num) => `Appended to Project ${num} manuscript notes.`,
    toastEvidenceAdded: (count) => `Saved ${count} file(s) to this page's evidenceStore.`,
    toastPageCleared: (num) => `Project ${num} chatHistory, paperSections & evidenceStore reset.`,
    draftTitlePrefix: "Manuscript Preview",
    draftCloseAria: "Close manuscript modal",
    draftPreviewTab: "Full Manuscript",
    draftSectionsTab: "8 Sections Editor",
    draftEvidenceTab: "Evidence Store",
    draftResetTemplate: "Reset Sections",
    draftCopy: "Copy Markdown",
    draftDownloadMd: "Download .md",
    draftEditorAria: "Manuscript section editor",
    draftWordsSuffix: "words",
    draftAutoSaved: (num) => `Auto-saved per URL in localStorage for Project ${num}`,
    sectionEmptyPlaceholder: "No content yet. Run Auto-Collab, call a specialist agent, or write directly here...",
    sectionDrafted: "Drafted",
    sectionEmpty: "Empty",
    evidenceEmptyTitle: "No evidence files stored on this page",
    evidenceEmptyDesc:
      "Attach .txt, .md, .csv, or .jsonl experiment logs or datasets. Every specialist agent—especially the Experiment Designer—will automatically read exact figures from here.",
    evidenceUploadBtn: "Upload Evidence File",
    evidenceDeleteAria: "Delete evidence file",
    evidenceHintBanner:
      "Files below persist in this URL's localStorage evidenceStore and are injected into every agent prompt so tables and analyses cite real figures.",
    settingsTitle: "API & Model Settings",
    settingsSubtitle:
      "Configure Google Gemini API or Local OpenAI-Compatible Endpoint (stored in localStorage) and back up all 140 projects",
    settingsCloseAria: "Close settings",
    aiProviderHeading: "LLM Engine",
    serverGeminiTitle: "Gemini (Server Key)",
    serverGeminiReady: "Uses server GEMINI_API_KEY fallback",
    serverGeminiNeedsKey: "Requires server API key",
    customGeminiTitle: "Gemini (Personal Key)",
    customGeminiSub: "Stored in localStorage",
    localEndpointTitle: "Local Endpoint (Offline)",
    localEndpointSub: "llama.cpp / Ollama",
    geminiModelLabel: "Gemini Model",
    customGeminiKeyLabel: "GEMINI_API_KEY (Personal Override)",
    customGeminiKeyPlaceholder: "Enter your Gemini API key",
    showKeyAria: "Show key",
    hideKeyAria: "Hide key",
    customGeminiKeyNote:
      "Stored only in your browser's localStorage and forwarded via header to the server proxy. Falls back to server GEMINI_API_KEY when using Server Key mode.",
    localUrlLabel: "OpenAI-Compatible Base URL",
    localModelLabel: "Model Name",
    localKeyLabel: "API Key (Optional)",
    localKeyPlaceholder: "Leave blank if not required",
    testConnectionBtn: "Test Endpoint Connection",
    ollamaHint: "Ollama example:",
    backupHeading: "Export / Import Backup (.json)",
    backupDesc:
      "Back up chatHistory, paperSections, and evidenceStore for all 140 projects in one JSON file.",
    exportBackupBtn: "Export Backup (.json)",
    importBackupBtn: "Import Backup (.json)",
    backupExportOk: "Backup of all 140 projects exported to JSON.",
    backupImportOk: (count) => `Successfully restored ${count} research projects from backup.`,
    backupImportFail: "Failed to import JSON backup file.",
    backupReadFail: "Unable to read the selected file.",
    clearPageHeading: (num) => `Reset Project ${num} State`,
    clearPageDesc:
      "Clear chatHistory, paperSections, and evidenceStore on this URL only without affecting the other 139 pages.",
    clearPageBtn: "Reset This Page",
    cancelBtn: "Cancel",
    confirmDeleteBtn: "Yes, Reset",
    saveSettingsBtn: "Save Settings",
    draftContributionHeading: (handle, stamp) => `Note from ${handle} (${stamp})`,
  },
  id: {
    brandName: "OpenResearch Multi-Agent Lab",
    directoryLabel: "Direktori Katalog",
    projectsUnit: "Proyek Mandiri",
    categoriesUnit: "7 Kategori Riset",
    homeIntro:
      "Pilih kategori atau cari lintas 140 proyek riset untuk membuka ruang kerja multi-agen layar penuh. Setiap URL menyimpan chatHistory, paperSections terstruktur, dan evidenceStore secara terpisah di localStorage.",
    allCategoriesTab: "Semua Kategori",
    searchPlaceholder: "Cari cepat lintas 140 topik...",
    searchAriaLabel: "Cari proyek riset lintas 7 kategori",
    foundPrefix: "Ditemukan",
    ofWord: "dari",
    projectsWord: "proyek",
    forWord: "untuk",
    resetSearch: "Reset pencarian",
    noResults: "Tidak ada proyek riset yang cocok dengan pencarian",
    showAllProjects: "Tampilkan Semua Proyek",
    openWorkspace: "Buka Ruang Kajian",
    savedDraftLabel: "Naskah tersusun",
    questionsSuffix: "tanya",
    draftShort: "Naskah",
    sectionsRatio: (done, total) => `${done}/${total} bab`,
    evidenceCount: (count) => `${count} file bukti`,
    agentTeamPrefix: "Tim agen:",
    footerHomeLeft: "OpenResearch Multi-Agent Lab · 140 Proyek Riset Mandiri",
    footerHomeRight: "Mendukung Google Gemini API dan Endpoint Lokal OpenAI-Compatible (llama.cpp / Ollama)",
    settingsFull: "Pengaturan API & Model",
    settingsShort: "Pengaturan",
    backDirectory: "Beranda Direktori",
    backShort: "Beranda",
    selectAgentAria: "Pilih Target Agen",
    viewDownloadDraft: "Lihat & Unduh Naskah Utuh",
    draftSavedSr: "Naskah memiliki bab tersusun",
    projectLabel: "Proyek",
    researchTeam: "Tim Agen Riset Multi-Agent",
    starterPromptsTitle: "Aksi cepat siap jalan (Starter Prompts)",
    starterPromptsAutoHint:
      "Mode Semua Tim Agen (Auto-Collab) aktif: mengeklik aksi cepat menjalankan 4 panggilan API berurutan dan memperbarui paperSections otomatis.",
    starterPromptsSingleHint: (handle) =>
      `Mode spesialis tunggal aktif: hanya ${handle} yang merespons dan memperbarui bab terkait.`,
    copyBtn: "Salin",
    copiedBtn: "Disalin",
    copyCodeBtn: "Salin kode",
    saveToDraft: "Simpan ke Catatan",
    savedToDraft: "Tersimpan",
    regenerate: "Ulangi",
    generating: "Menyusun analisis...",
    generationStopped: "*Generasi dihentikan oleh pengguna.*",
    emptyResponseError:
      "Model tidak mengembalikan teks respons. Silakan coba kirim ulang perintah Anda.",
    genericAiError: "Terjadi kesalahan saat berkomunikasi dengan layanan AI.",
    autoCollabRunning: "Pipeline Auto-Collab Berjalan (4 Agen Berurutan)",
    autoCollabDone: "Pipeline Auto-Collab Selesai (4/4 Agen)",
    autoCollabStopped: "Pipeline Auto-Collab Dihentikan",
    autoCollabStepLabel: (step, total) => `Tahap ${step}/${total}`,
    autoCollabWaiting: "Menunggu",
    autoCollabWorking: "Bekerja...",
    autoCollabCompleted: "Selesai",
    autoCollabFailed: "Gagal",
    updatedSectionsLabel: "Bab paperSections diperbarui:",
    attachTitle: "Lampirkan file bukti/data eksperimen (.txt, .md, .csv, .jsonl) ke evidenceStore halaman ini",
    attachAria: "Lampirkan file bukti",
    removeAttachmentAria: "Hapus file",
    composerPlaceholder: (num, handle) => `Perintahkan ${handle} pada Proyek ${num}...`,
    stopGenerationAria: "Hentikan generasi",
    sendMessageAria: "Kirim pesan",
    attachmentsHint: "evidenceStore:",
    evidenceStoredLabel: (count) => `${count} file bukti aktif`,
    manageEvidenceBtn: "Kelola",
    storedPerUrl: "Tersimpan per URL",
    unsupportedExtError: (name) =>
      `Format "${name}" tidak didukung. Gunakan .txt, .md, .csv, atau .jsonl.`,
    maxFileSizeError: (name) =>
      `Ukuran "${name}" melebihi batas 512 KB per lampiran.`,
    readFileError: (name) => `Gagal membaca isi file "${name}".`,
    defaultAttachmentPrompt: (names, num) =>
      `Analisis file bukti/data eksperimen terlampir (${names}) untuk Proyek ${num}, ekstrak angka aktual ke results_and_analysis, dan perbarui naskah.`,
    providerLocal: (model) => `Endpoint Lokal · ${model || "default"}`,
    providerCustomGemini: (model) => `Gemini Key Pribadi · ${model}`,
    providerServerGemini: (model) => `Gemini Server · ${model}`,
    toastSettingsSaved: "Pengaturan API & model berhasil disimpan.",
    toastBackupRestored: "Backup seluruh proyek berhasil dipulihkan.",
    toastDraftAdded: (num) => `Ditambahkan ke catatan naskah Proyek ${num}.`,
    toastEvidenceAdded: (count) => `${count} file disimpan ke evidenceStore halaman ini.`,
    toastPageCleared: (num) => `chatHistory, paperSections & evidenceStore Proyek ${num} telah direset.`,
    draftTitlePrefix: "Naskah Utuh",
    draftCloseAria: "Tutup modal naskah",
    draftPreviewTab: "Pratinjau Utuh",
    draftSectionsTab: "Edit 8 Bab",
    draftEvidenceTab: "Evidence Store",
    draftResetTemplate: "Reset Bab",
    draftCopy: "Salin Markdown",
    draftDownloadMd: "Unduh .md",
    draftEditorAria: "Editor bab naskah kajian",
    draftWordsSuffix: "kata",
    draftAutoSaved: (num) =>
      `Tersimpan otomatis per URL di localStorage untuk Proyek ${num}`,
    sectionEmptyPlaceholder:
      "Belum ada isi. Jalankan Auto-Collab, panggil agen spesialis, atau tulis langsung di sini...",
    sectionDrafted: "Terisi",
    sectionEmpty: "Kosong",
    evidenceEmptyTitle: "Belum ada file bukti tersimpan di halaman ini",
    evidenceEmptyDesc:
      "Unggah log eksperimen atau dataset (.txt, .md, .csv, .jsonl). Setiap agen—khususnya Desainer Eksperimen—akan otomatis memakai angka nyata dari file tersebut.",
    evidenceUploadBtn: "Unggah File Bukti",
    evidenceDeleteAria: "Hapus file bukti",
    evidenceHintBanner:
      "File di bawah tersimpan di localStorage evidenceStore khusus URL ini dan selalu dikirim ke prompt agen agar tabel & analisis memakai angka nyata.",
    settingsTitle: "Pengaturan API & Model",
    settingsSubtitle:
      "Konfigurasi Google Gemini API atau Endpoint Lokal OpenAI-Compatible (disimpan di localStorage) serta cadangan 140 proyek",
    settingsCloseAria: "Tutup pengaturan",
    aiProviderHeading: "Mesin LLM",
    serverGeminiTitle: "Gemini (Key Server)",
    serverGeminiReady: "Fallback GEMINI_API_KEY server",
    serverGeminiNeedsKey: "Memerlukan key server",
    customGeminiTitle: "Gemini (Key Sendiri)",
    customGeminiSub: "Disimpan di localStorage",
    localEndpointTitle: "Endpoint Lokal (Offline)",
    localEndpointSub: "llama.cpp / Ollama",
    geminiModelLabel: "Model Gemini",
    customGeminiKeyLabel: "GEMINI_API_KEY (Pribadi)",
    customGeminiKeyPlaceholder: "Masukkan API key Gemini Anda",
    showKeyAria: "Tampilkan key",
    hideKeyAria: "Sembunyikan key",
    customGeminiKeyNote:
      "Disimpan hanya di localStorage browser Anda dan diteruskan melalui header ke proxy server aplikasi. Gunakan mode Key Server untuk fallback otomatis ke process.env.GEMINI_API_KEY.",
    localUrlLabel: "Base URL OpenAI-Compatible",
    localModelLabel: "Nama Model",
    localKeyLabel: "API Key (Opsional)",
    localKeyPlaceholder: "Kosongkan jika tidak perlu",
    testConnectionBtn: "Uji Koneksi Endpoint",
    ollamaHint: "Contoh Ollama:",
    backupHeading: "Ekspor / Impor Backup (.json)",
    backupDesc:
      "Cadangkan chatHistory, paperSections, dan evidenceStore dari seluruh 140 proyek dalam satu file JSON.",
    exportBackupBtn: "Ekspor Backup (.json)",
    importBackupBtn: "Impor Backup (.json)",
    backupExportOk: "Backup seluruh 140 proyek berhasil diekspor ke JSON.",
    backupImportOk: (count) =>
      `Berhasil memulihkan ${count} proyek riset dari file backup.`,
    backupImportFail: "Gagal mengimpor file JSON.",
    backupReadFail: "Tidak dapat membaca file yang dipilih.",
    clearPageHeading: (num) => `Reset Data Proyek ${num}`,
    clearPageDesc:
      "Hapus chatHistory, paperSections, dan evidenceStore pada halaman URL ini saja tanpa memengaruhi 139 halaman lainnya.",
    clearPageBtn: "Reset Halaman Ini",
    cancelBtn: "Batal",
    confirmDeleteBtn: "Ya, Reset",
    saveSettingsBtn: "Simpan Pengaturan",
    draftContributionHeading: (handle, stamp) => `Catatan ${handle} (${stamp})`,
  },
};
