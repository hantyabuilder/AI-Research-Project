import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { LabSettings, ProviderMode } from "../types/research";
import {
  buildAllPagesBackup,
  importAllPagesBackup,
  triggerFileDownload,
} from "../utils/storage";
import { testLocalEndpoint } from "../utils/chatClient";

interface SettingsModalProps {
  isOpen: boolean;
  settings: LabSettings;
  hasServerKey: boolean;
  activePageNumber?: string;
  showClearPage?: boolean;
  onSaveSettings: (next: LabSettings) => void;
  onBackupImported: () => void;
  onClearCurrentPage?: () => void;
  onClose: () => void;
}

const GEMINI_MODELS = [
  { id: "gemini-helium", label: "Gemini Helium (Cepat & Seimbang)" },
  { id: "gemini-4-hydrogen", label: "Gemini 4 Hydrogen" },
  { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash Lite" },
];

export function SettingsModal({
  isOpen,
  settings,
  hasServerKey,
  activePageNumber,
  showClearPage = true,
  onSaveSettings,
  onBackupImported,
  onClearCurrentPage,
  onClose,
}: SettingsModalProps) {
  const [draftSettings, setDraftSettings] = useState<LabSettings>(settings);
  const [showKey, setShowKey] = useState(false);
  const [testingLocal, setTestingLocal] = useState(false);
  const [localTestResult, setLocalTestResult] = useState<{
    ok: boolean;
    models: string[];
    message: string;
  } | null>(null);
  const [backupStatus, setBackupStatus] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDraftSettings(settings);
    setLocalTestResult(null);
    setBackupStatus(null);
    setConfirmClear(false);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, settings, onClose]);

  if (!isOpen) return null;

  const setMode = (providerMode: ProviderMode) => {
    setDraftSettings((prev) => ({ ...prev, providerMode }));
  };

  const handleTestLocal = async () => {
    setTestingLocal(true);
    setLocalTestResult(null);
    const result = await testLocalEndpoint(
      draftSettings.localBaseUrl,
      draftSettings.localApiKey
    );
    setLocalTestResult(result);
    if (result.ok && result.models.length > 0 && draftSettings.localModel === "default") {
      setDraftSettings((prev) => ({ ...prev, localModel: result.models[0] }));
    }
    setTestingLocal(false);
  };

  const handleSave = () => {
    onSaveSettings(draftSettings);
    onClose();
  };

  const handleExportAll = () => {
    const payload = buildAllPagesBackup();
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerFileDownload(
      JSON.stringify(payload, null, 2),
      `group1-research-lab-backup-20-pages-${dateStamp}.json`,
      "application/json"
    );
    setBackupStatus({
      kind: "success",
      text: "Backup 20 halaman berhasil diekspor ke file JSON.",
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const text = await file.text();
      const res = importAllPagesBackup(text);
      if (res.ok) {
        onBackupImported();
        setBackupStatus({
          kind: "success",
          text: `Berhasil memulihkan ${res.importedCount} halaman kajian dari file backup.`,
        });
      } else {
        setBackupStatus({
          kind: "error",
          text: res.error || "Gagal mengimpor file JSON.",
        });
      }
    } catch {
      setBackupStatus({
        kind: "error",
        text: "Tidak dapat membaca file yang dipilih.",
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Pengaturan Model dan Backup Data"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#12161D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              Pengaturan Lab &amp; Backup
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Konfigurasi mesin AI (Gemini API atau Endpoint Lokal) serta cadangan 20 halaman
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Provider Selection */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-200">
              Sumber Model AI
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setMode("server_gemini")}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  draftSettings.providerMode === "server_gemini"
                    ? "border-sky-400/70 bg-sky-500/[0.1]"
                    : "border-white/[0.08] bg-[#0B0D11] hover:border-white/[0.18]"
                }`}
              >
                <p className="text-xs font-semibold text-slate-100">
                  Gemini Server
                </p>
                <p className="mt-1 text-[11px] leading-snug text-slate-400">
                  {hasServerKey ? "Siap digunakan langsung" : "Memerlukan key server"}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode("custom_gemini")}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  draftSettings.providerMode === "custom_gemini"
                    ? "border-sky-400/70 bg-sky-500/[0.1]"
                    : "border-white/[0.08] bg-[#0B0D11] hover:border-white/[0.18]"
                }`}
              >
                <p className="text-xs font-semibold text-slate-100">
                  Gemini Key Sendiri
                </p>
                <p className="mt-1 text-[11px] leading-snug text-slate-400">
                  Simpan lokal di browser
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode("local_openai")}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  draftSettings.providerMode === "local_openai"
                    ? "border-sky-400/70 bg-sky-500/[0.1]"
                    : "border-white/[0.08] bg-[#0B0D11] hover:border-white/[0.18]"
                }`}
              >
                <p className="text-xs font-semibold text-slate-100">
                  Endpoint Lokal
                </p>
                <p className="mt-1 text-[11px] leading-snug text-slate-400">
                  llama.cpp / Ollama
                </p>
              </button>
            </div>

            {draftSettings.providerMode !== "local_openai" ? (
              <div className="space-y-3 rounded-xl border border-white/[0.07] bg-[#0B0D11] p-4">
                <div>
                  <label
                    htmlFor="gemini-model-select"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Model Gemini
                  </label>
                  <select
                    id="gemini-model-select"
                    value={draftSettings.geminiModel}
                    onChange={(e) =>
                      setDraftSettings((prev) => ({
                        ...prev,
                        geminiModel: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#12161D] px-3 py-2 text-sm text-slate-100 focus:border-sky-400/60 focus:outline-none"
                  >
                    {GEMINI_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                {draftSettings.providerMode === "custom_gemini" && (
                  <div>
                    <label
                      htmlFor="custom-gemini-key"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Gemini API Key Pribadi
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="custom-gemini-key"
                        type={showKey ? "text" : "password"}
                        value={draftSettings.customGeminiKey}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            customGeminiKey: e.target.value,
                          }))
                        }
                        placeholder="Masukkan API key Gemini Anda"
                        autoComplete="off"
                        className="w-full rounded-lg border border-white/[0.1] bg-[#12161D] py-2 pr-10 pl-3 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowKey((s) => !s)}
                        aria-label={showKey ? "Sembunyikan key" : "Tampilkan key"}
                        className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-200"
                      >
                        {showKey ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                      Kunci disimpan hanya di localStorage browser Anda dan diteruskan melalui header permintaan ke proxy server aplikasi saat Anda mengirim pesan.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3 rounded-xl border border-white/[0.07] bg-[#0B0D11] p-4">
                <div>
                  <label
                    htmlFor="local-base-url"
                    className="block text-xs font-medium text-slate-300"
                  >
                    URL Endpoint OpenAI-Compatible
                  </label>
                  <input
                    id="local-base-url"
                    type="text"
                    value={draftSettings.localBaseUrl}
                    onChange={(e) =>
                      setDraftSettings((prev) => ({
                        ...prev,
                        localBaseUrl: e.target.value,
                      }))
                    }
                    placeholder="http://localhost:8080/v1"
                    className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#12161D] px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="local-model-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Nama Model Lokal
                    </label>
                    <input
                      id="local-model-name"
                      type="text"
                      value={draftSettings.localModel}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          localModel: e.target.value,
                        }))
                      }
                      placeholder="default / qwen2.5-coder:7b"
                      className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#12161D] px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="local-api-key"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Bearer Token (Opsional)
                    </label>
                    <input
                      id="local-api-key"
                      type="password"
                      value={draftSettings.localApiKey}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          localApiKey: e.target.value,
                        }))
                      }
                      placeholder="Kosongkan jika tidak perlu"
                      autoComplete="off"
                      className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#12161D] px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleTestLocal}
                    disabled={testingLocal}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.06] disabled:opacity-50"
                  >
                    {testingLocal && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>Uji Koneksi Endpoint</span>
                  </button>
                  <span className="text-[11px] text-slate-400">
                    Contoh Ollama: <code className="text-slate-300">http://localhost:11434/v1</code>
                  </span>
                </div>

                {localTestResult && (
                  <div
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      localTestResult.ok
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-200"
                    }`}
                  >
                    <p>{localTestResult.message}</p>
                    {localTestResult.models.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {localTestResult.models.slice(0, 8).map((modelId) => (
                          <button
                            key={modelId}
                            type="button"
                            onClick={() =>
                              setDraftSettings((prev) => ({
                                ...prev,
                                localModel: modelId,
                              }))
                            }
                            className="rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-100 hover:bg-emerald-500/20"
                          >
                            {modelId}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>

          <hr className="border-white/[0.08]" />

          {/* Export / Import 20 Pages JSON */}
          <section className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">
                Ekspor / Impor Backup 20 Halaman (.json)
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Cadangkan seluruh riwayat obrolan dan draf kajian dari halaman 01 hingga 20 dalam satu file JSON terpadu.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportAll}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0B0D11] px-4 py-2 text-xs font-medium text-slate-100 transition-colors hover:bg-white/[0.06]"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" />
                <span>Ekspor Backup (.json)</span>
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0B0D11] px-4 py-2 text-xs font-medium text-slate-100 transition-colors hover:bg-white/[0.06]"
              >
                <Upload className="h-3.5 w-3.5 text-slate-300" />
                <span>Impor Backup (.json)</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            {backupStatus && (
              <div
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                  backupStatus.kind === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-200"
                }`}
              >
                {backupStatus.kind === "success" && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>{backupStatus.text}</span>
              </div>
            )}
          </section>

          {/* Clear Current Page History */}
          {showClearPage && onClearCurrentPage && (
            <>
              <hr className="border-white/[0.08]" />
              <section className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">
                    Riwayat Proyek {activePageNumber}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Hapus pesan obrolan pada halaman ini saja tanpa memengaruhi 19 halaman lainnya.
                  </p>
                </div>
                {confirmClear ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs text-slate-300 hover:bg-white/[0.06]"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClearCurrentPage();
                        setConfirmClear(false);
                      }}
                      className="rounded-lg bg-rose-500/90 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
                    >
                      Ya, Hapus
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus Obrolan Halaman Ini</span>
                  </button>
                )}
              </section>
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.08] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
          >
            Simpan Pengaturan
          </button>
        </div>
      </div>
    </div>
  );
}
