import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import {
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  FilePlus2,
  FileText,
  Paperclip,
  RotateCcw,
  Settings,
  Square,
  X,
} from "lucide-react";
import { AGENT_ORDER, AGENTS, buildSystemInstruction } from "../data/agents";
import type {
  AgentId,
  Attachment,
  ChatMessage,
  LabSettings,
  PageRecord,
  ResearchPage,
} from "../types/research";
import {
  buildDefaultDraft,
  formatBytes,
  loadPageRecord,
  loadSettings,
  savePageRecord,
  saveSettings,
} from "../utils/storage";
import { checkServerHealth, sendChatStream } from "../utils/chatClient";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { DraftDrawer } from "./DraftDrawer";
import { SettingsModal } from "./SettingsModal";

const ALLOWED_EXTENSIONS = [".txt", ".md", ".csv", ".jsonl"];
const MAX_ATTACHMENT_BYTES = 512 * 1024; // 512 KB per file

function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function ProjectWorkspace({ page }: { page: ResearchPage }) {
  const [pageRecord, setPageRecord] = useState<PageRecord>(() =>
    loadPageRecord(page.id)
  );
  const [selectedAgent, setSelectedAgent] = useState<AgentId>("auto");
  const [settings, setSettings] = useState<LabSettings>(() => loadSettings());
  const [hasServerKey, setHasServerKey] = useState<boolean>(true);

  const [inputValue, setInputValue] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const [isDraftOpen, setIsDraftOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [savedDraftMsgId, setSavedDraftMsgId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  // Check server Gemini key availability once on mount
  useEffect(() => {
    checkServerHealth().then((health) => {
      setHasServerKey(health.hasServerKey);
    });
  }, []);

  // Persist current standalone page record keyed strictly by URL path
  useEffect(() => {
    savePageRecord(pageRecord);
  }, [pageRecord]);

  // Auto-grow textarea height smoothly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [inputValue]);

  // Keep latest message visible while streaming
  useEffect(() => {
    if (pageRecord.messages.length === 0 && !isStreaming) return;
    messagesEndRef.current?.scrollIntoView({ behavior: isStreaming ? "auto" : "smooth" });
  }, [pageRecord.messages.length, isStreaming]);

  const handleStopStreaming = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
  };

  const sendMessage = useCallback(
    async (
      rawText: string,
      options?: { overrideAgent?: AgentId; files?: Attachment[]; baseMessages?: ChatMessage[] }
    ) => {
      const text = rawText.trim();
      const files = options?.files ?? attachments;
      if (!text && files.length === 0) return;
      if (isStreaming) return;

      const agentToUse: AgentId = options?.overrideAgent ?? selectedAgent;
      const effectiveText =
        text ||
        `Analisis data atau catatan eksperimen pada file terlampir (${files
          .map((f) => f.name)
          .join(", ")}) untuk topik Proyek ${page.number}.`;

      const userMsg: ChatMessage = {
        id: createId("msg_u"),
        role: "user",
        content: effectiveText,
        timestamp: new Date().toISOString(),
        attachments: files.length > 0 ? files : undefined,
      };

      const assistantMsgId = createId("msg_a");
      const assistantPlaceholder: ChatMessage = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        agentId: agentToUse,
        timestamp: new Date().toISOString(),
      };

      const historyBase = options?.baseMessages ?? pageRecord.messages;
      const historyForApi = [...historyBase, userMsg];

      setPageRecord((prev) => ({
        ...prev,
        messages: [...historyBase, userMsg, assistantPlaceholder],
      }));
      setInputValue("");
      setAttachments([]);
      setAttachmentError(null);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const systemInstruction = buildSystemInstruction(page, agentToUse);
      let accumulated = "";

      try {
        await sendChatStream(settings, systemInstruction, historyForApi, {
          signal: controller.signal,
          onChunk: (chunk) => {
            accumulated += chunk;
            const snapshot = accumulated;
            setPageRecord((prev) => ({
              ...prev,
              messages: prev.messages.map((m) =>
                m.id === assistantMsgId ? { ...m, content: snapshot } : m
              ),
            }));
          },
        });

        if (!accumulated.trim()) {
          setPageRecord((prev) => ({
            ...prev,
            messages: prev.messages.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content:
                      "Model tidak mengembalikan teks respons. Silakan coba kirim ulang pertanyaan Anda.",
                    isError: true,
                  }
                : m
            ),
          }));
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          setPageRecord((prev) => ({
            ...prev,
            messages: prev.messages.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content:
                      accumulated.trim() || "*Generasi dihentikan oleh pengguna.*",
                  }
                : m
            ),
          }));
        } else {
          const message =
            err instanceof Error
              ? err.message
              : "Terjadi kesalahan saat berkomunikasi dengan layanan AI.";
          setPageRecord((prev) => ({
            ...prev,
            messages: prev.messages.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content: message,
                    isError: true,
                  }
                : m
            ),
          }));
        }
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setIsStreaming(false);
      }
    },
    [attachments, isStreaming, page, pageRecord.messages, selectedAgent, settings]
  );

  const handleRegenerateLast = () => {
    if (isStreaming || pageRecord.messages.length < 2) return;
    const msgs = [...pageRecord.messages];
    const lastMsg = msgs[msgs.length - 1];
    if (lastMsg.role !== "assistant") return;

    const lastUserIndex = msgs.length - 2;
    const lastUser = msgs[lastUserIndex];
    if (!lastUser || lastUser.role !== "user") return;

    const priorMessages = msgs.slice(0, lastUserIndex);
    void sendMessage(lastUser.content, {
      overrideAgent: lastMsg.agentId ?? selectedAgent,
      files: lastUser.attachments,
      baseMessages: priorMessages,
    });
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (fileList.length === 0) return;

    setAttachmentError(null);
    const validFiles: Attachment[] = [];

    for (const file of fileList) {
      const lower = file.name.toLowerCase();
      const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!hasValidExt) {
        setAttachmentError(
          `Format "${file.name}" tidak didukung. Gunakan .txt, .md, .csv, atau .jsonl.`
        );
        continue;
      }
      if (file.size > MAX_ATTACHMENT_BYTES) {
        setAttachmentError(
          `Ukuran "${file.name}" melebihi batas 512 KB per lampiran.`
        );
        continue;
      }
      try {
        const content = await file.text();
        validFiles.push({
          id: createId("att"),
          name: file.name,
          size: file.size,
          mimeType: file.type || "text/plain",
          content,
        });
      } catch {
        setAttachmentError(`Gagal membaca isi file "${file.name}".`);
      }
    }

    if (validFiles.length > 0) {
      setAttachments((prev) => [...prev, ...validFiles].slice(0, 4));
    }
  };

  const handleComposerKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming) {
        void sendMessage(inputValue);
      }
    }
  };

  const handleCopyMessage = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedMsgId(msg.id);
      window.setTimeout(() => {
        setCopiedMsgId((prev) => (prev === msg.id ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSaveMessageToDraft = (msg: ChatMessage) => {
    const agent = AGENTS[msg.agentId ?? "auto"];
    const stamp = new Date().toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const section = `\n\n---\n\n### Kontribusi ${agent.handle} (${stamp})\n\n${msg.content.trim()}\n`;

    setPageRecord((prev) => ({
      ...prev,
      draft: `${prev.draft.trimEnd()}${section}`,
    }));
    setSavedDraftMsgId(msg.id);
    showToast(`Ditambahkan ke Draf Kajian ${page.number}.`);
    window.setTimeout(() => {
      setSavedDraftMsgId((prev) => (prev === msg.id ? null : prev));
    }, 1800);
  };

  const handleSaveSettings = (next: LabSettings) => {
    setSettings(next);
    saveSettings(next);
    showToast("Pengaturan berhasil disimpan.");
  };

  const handleBackupImported = () => {
    setPageRecord(loadPageRecord(page.id));
    showToast("Backup 20 proyek berhasil dipulihkan.");
  };

  const handleClearCurrentPage = () => {
    setPageRecord({
      pageId: page.id,
      messages: [],
      draft: buildDefaultDraft(page),
      updatedAt: new Date().toISOString(),
    });
    showToast(`Riwayat Proyek ${page.number} telah dikosongkan.`);
  };

  const providerLabel = useMemo(() => {
    if (settings.providerMode === "local_openai") {
      return `Endpoint Lokal · ${settings.localModel || "default"}`;
    }
    if (settings.providerMode === "custom_gemini") {
      return `Gemini API Key Pribadi · ${settings.geminiModel}`;
    }
    return `Gemini Server · ${settings.geminiModel}`;
  }, [settings]);

  const draftHasCustomContent =
    pageRecord.draft.trim() !== buildDefaultDraft(page).trim();

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[#0B0D11] text-[#E2E8F0]">
      {/* Simple Multi-Page Header (No Prev/Next Arrows) */}
      <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#12161D]/95 px-3 backdrop-blur-sm sm:px-5">
        {/* Left: Back to Home Directory + Active Project Title */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="/index.html"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#0B0D11] px-2.5 text-xs font-medium whitespace-nowrap text-slate-100 transition-colors hover:border-white/[0.18] hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 sm:px-3"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden sm:inline">Beranda Direktori</span>
            <span className="sm:hidden">Beranda</span>
          </a>

          <div className="hidden h-4 w-px bg-white/[0.1] md:block" aria-hidden="true" />

          <span className="hidden min-w-0 truncate text-xs font-medium text-slate-300 md:inline">
            <span className="mr-1.5 font-mono tabular-nums text-sky-400">{page.number}</span>
            {page.title}
          </span>
        </div>

        {/* Right: Agent Selector, Draft (.md), Settings Gear */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="relative">
            <select
              aria-label="Pilih Target Agen"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value as AgentId)}
              className="h-9 max-w-[150px] appearance-none rounded-lg border border-white/[0.09] bg-[#0B0D11] pr-7 pl-2.5 text-xs font-medium text-slate-100 transition-colors hover:border-white/[0.18] focus:border-sky-400/60 focus:outline-none sm:max-w-[220px] sm:pl-3"
            >
              {AGENT_ORDER.map((id) => (
                <option key={id} value={id} className="bg-[#12161D] text-slate-100">
                  {id === "auto" ? "Semua Tim Agen" : AGENTS[id].label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>

          <button
            type="button"
            onClick={() => setIsDraftOpen(true)}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#0B0D11] px-2.5 text-xs font-medium whitespace-nowrap text-slate-100 transition-colors hover:border-sky-400/40 hover:bg-sky-500/[0.08] sm:px-3"
          >
            <FileText className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden lg:inline">Lihat &amp; Unduh Draf Kajian</span>
            <span className="font-mono text-[11px] text-slate-300 lg:text-slate-400">.md</span>
            {draftHasCustomContent && (
              <span className="sr-only">Draf memiliki catatan tersimpan</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            title="Pengaturan API Key / Localhost"
            aria-label="Pengaturan API Key / Localhost"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#0B0D11] text-slate-300 transition-colors hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main 100% Full-Screen Centered Conversational Workspace */}
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <div className="mx-auto w-full max-w-4xl px-4 pt-8 pb-10 sm:px-6 md:pt-12">
          {pageRecord.messages.length === 0 ? (
            <section className="flex flex-col">
              {/* Editorial Research Project Header */}
              <div className="mb-8 border-b border-white/[0.08] pb-7">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                  <span className="font-mono tabular-nums text-sky-400">
                    Proyek {page.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Open-Source AI Research Lab</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.domain}</span>
                </div>

                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl leading-[1.22]">
                  {page.title}
                </h1>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  {page.summary}
                </p>
              </div>

              {/* Opening Welcome Message from 4-Agent Team */}
              <div className="mb-8">
                <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-sky-400">Tim Agen Riset</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    @ArsitekTeori, @InsinyurSistem, @DesainerEksperimen, @PenulisNaskah
                  </span>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-[#12161D] px-5 py-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  <MarkdownRenderer content={page.welcomeMessage} />
                </div>
              </div>

              {/* 4 Topic-Specific Starter Prompts */}
              <div>
                <p className="mb-3 text-xs font-medium text-slate-400">
                  Pertanyaan pemantik untuk proyek ini
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {page.starterPrompts.map((starter) => {
                    const agent = AGENTS[starter.agentId];
                    return (
                      <button
                        key={starter.id}
                        type="button"
                        onClick={() => {
                          setSelectedAgent(starter.agentId);
                          void sendMessage(starter.prompt, {
                            overrideAgent: starter.agentId,
                          });
                        }}
                        className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12161D] p-4 text-left transition-colors hover:border-sky-400/45 hover:bg-[#161B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <span className={agent.accentText}>{agent.handle}</span>
                            <span aria-hidden="true">·</span>
                            <span>{starter.category}</span>
                          </div>
                          <p className="mt-2 text-sm font-medium leading-snug text-slate-100 group-hover:text-white">
                            {starter.label}
                          </p>
                        </div>
                        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                          {starter.prompt}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : (
            <div className="space-y-7">
              {/* Quiet Topic Context Bar at Top of Active Thread */}
              <div className="border-b border-white/[0.07] pb-4">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                  <span className="font-mono tabular-nums text-sky-400">
                    Proyek {page.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{page.domain}</span>
                </div>
                <h1 className="mt-1 text-lg font-semibold leading-snug text-slate-100">
                  {page.title}
                </h1>
              </div>

              {/* Message Thread */}
              {pageRecord.messages.map((msg, idx) => {
                const isLastMessage = idx === pageRecord.messages.length - 1;
                if (msg.role === "user") {
                  return (
                    <article key={msg.id} className="flex justify-end">
                      <div className="max-w-[88%] rounded-2xl border border-white/[0.08] bg-[#181E29] px-4.5 py-3 text-sm leading-relaxed text-slate-100 sm:max-w-[78%] sm:text-[15px]">
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                        {msg.attachments && msg.attachments.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/[0.08] pt-2 text-xs text-slate-300">
                            {msg.attachments.map((att) => (
                              <span key={att.id} className="inline-flex items-center gap-1 font-mono text-[11px]">
                                <Paperclip className="h-3 w-3 text-sky-400" />
                                {att.name} ({formatBytes(att.size)})
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                }

                const agent = AGENTS[msg.agentId ?? "auto"];
                const isCurrentlyStreaming = isStreaming && isLastMessage;

                return (
                  <article key={msg.id} className="group flex flex-col">
                    <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                      <span className={`font-medium ${agent.accentText}`}>
                        {agent.handle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{agent.role}</span>
                    </div>

                    <div
                      className={
                        msg.isError
                          ? "rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                          : "min-w-0"
                      }
                    >
                      {msg.content ? (
                        <MarkdownRenderer content={msg.content} />
                      ) : isCurrentlyStreaming ? (
                        <div className="flex items-center gap-2 py-2 text-sm text-slate-400">
                          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-sky-400" />
                          <span>Menyusun analisis...</span>
                        </div>
                      ) : null}
                    </div>

                    {msg.content && !isCurrentlyStreaming && !msg.isError && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg)}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-slate-100"
                        >
                          {copiedMsgId === msg.id ? (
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
                          onClick={() => handleSaveMessageToDraft(msg)}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-sky-500/[0.12] hover:text-sky-300"
                        >
                          {savedDraftMsgId === msg.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Tersimpan di Draf</span>
                            </>
                          ) : (
                            <>
                              <FilePlus2 className="h-3.5 w-3.5" />
                              <span>Simpan ke Draf Kajian</span>
                            </>
                          )}
                        </button>

                        {isLastMessage && (
                          <button
                            type="button"
                            onClick={handleRegenerateLast}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-slate-100"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>Ulangi</span>
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      {/* Bottom Input Composer */}
      <footer className="shrink-0 border-t border-white/[0.07] bg-[#0B0D11]/95 px-4 pt-3 pb-3.5 backdrop-blur-sm sm:px-6">
        <div className="mx-auto max-w-4xl">
          {attachmentError && (
            <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-200">
              <span>{attachmentError}</span>
              <button
                type="button"
                onClick={() => setAttachmentError(null)}
                aria-label="Tutup pesan error lampiran"
                className="text-rose-200/80 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {attachments.map((att) => (
                <div
                  key={att.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#151A23] px-2.5 py-1.5 text-xs text-slate-200"
                >
                  <Paperclip className="h-3.5 w-3.5 text-sky-400" />
                  <span className="max-w-[180px] truncate font-mono text-[11px]">
                    {att.name}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {formatBytes(att.size)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachments((prev) => prev.filter((item) => item.id !== att.id))
                    }
                    aria-label={`Hapus lampiran ${att.name}`}
                    className="rounded p-0.5 text-slate-400 hover:bg-white/[0.08] hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-end gap-2 rounded-2xl border border-white/[0.11] bg-[#12161D] p-2 transition-colors focus-within:border-sky-400/50">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Lampirkan catatan atau data eksperimen (.txt, .md, .csv, .jsonl)"
              aria-label="Lampirkan file"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
            >
              <Paperclip className="h-4.5 w-4.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.csv,.jsonl"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />

            <textarea
              ref={textareaRef}
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder={`Diskusi Proyek ${page.number} dengan ${AGENTS[selectedAgent].handle}...`}
              className="max-h-[180px] min-h-[40px] flex-1 resize-none bg-transparent py-2 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-[15px]"
            />

            {isStreaming ? (
              <button
                type="button"
                onClick={handleStopStreaming}
                aria-label="Hentikan generasi"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-950 transition-colors hover:bg-white"
              >
                <Square className="h-4 w-4 fill-current" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void sendMessage(inputValue)}
                disabled={!inputValue.trim() && attachments.length === 0}
                aria-label="Kirim pesan"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-slate-500"
              >
                <ArrowUp className="h-4.5 w-4.5" />
              </button>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
            <span>
              Lampiran: <code className="text-slate-400">.txt .md .csv .jsonl</code> · Tersimpan per URL <code className="text-slate-400">{page.path}</code>
            </span>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="text-slate-400 transition-colors hover:text-sky-300"
            >
              {providerLabel}
            </button>
          </div>
        </div>
      </footer>

      {/* Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/[0.12] bg-[#181E29] px-4 py-2 text-xs font-medium text-slate-100 shadow-xl"
        >
          {toast}
        </div>
      )}

      {/* Drawers & Modals */}
      <DraftDrawer
        isOpen={isDraftOpen}
        page={page}
        draft={pageRecord.draft}
        onChangeDraft={(nextDraft) =>
          setPageRecord((prev) => ({ ...prev, draft: nextDraft }))
        }
        onClose={() => setIsDraftOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        settings={settings}
        hasServerKey={hasServerKey}
        activePageNumber={page.number}
        showClearPage={true}
        onSaveSettings={handleSaveSettings}
        onBackupImported={handleBackupImported}
        onClearCurrentPage={handleClearCurrentPage}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
