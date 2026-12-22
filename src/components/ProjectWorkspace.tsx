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
  AlertCircle,
  ArrowLeft,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Database,
  FilePlus2,
  FileText,
  Loader2,
  Paperclip,
  RotateCcw,
  Settings,
  Square,
  X,
} from "lucide-react";
import {
  RESEARCH_GROUPS,
  getAgentOrderForGroup,
  getLocalizedAgent,
  getTeamHandlesText,
} from "../data/agents";
import { getLocalizedPage } from "../data/localizePage";
import type {
  AgentId,
  Attachment,
  ChatMessage,
  EvidenceFile,
  LabSettings,
  PageRecord,
  PaperSectionKey,
  PaperSections,
  ResearchPage,
  SpecialistAgentId,
} from "../types/research";
import {
  formatBytes,
  loadPageRecord,
  loadSettings,
  savePageRecord,
  saveSettings,
} from "../utils/storage";
import {
  PAPER_SECTION_SHORT_LABELS,
  applySectionFallback,
  buildAutoCollabPipeline,
  buildStageSystemInstruction,
  countPopulatedSections,
  createEmptyPaperSections,
  extractPaperSectionUpdates,
  mergePaperSections,
  stripSectionUpdateBlock,
} from "../utils/manuscript";
import { checkServerHealth, sendChatStream } from "../utils/chatClient";
import { UI_TEXT, loadLocale, saveLocale, type Locale } from "../utils/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { DraftDrawer, type ModalTab } from "./DraftDrawer";
import { SettingsModal } from "./SettingsModal";

const ALLOWED_EXTENSIONS = [".txt", ".md", ".csv", ".jsonl"];
const MAX_ATTACHMENT_BYTES = 512 * 1024; // 512 KB per file

type PipelineStepStatus = "waiting" | "running" | "done" | "error";

interface ActivePipelineState {
  runId: string;
  active: boolean;
  stopped: boolean;
  steps: Array<{
    step: number;
    agentId: SpecialistAgentId;
    status: PipelineStepStatus;
    updatedSections: PaperSectionKey[];
  }>;
}

function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function ProjectWorkspace({ page }: { page: ResearchPage }) {
  const [locale, setLocale] = useState<Locale>(() => loadLocale());
  const t = UI_TEXT[locale];

  const localizedPage = useMemo(() => getLocalizedPage(page, locale), [page, locale]);
  const groupInfo = RESEARCH_GROUPS[page.group];
  const agentOrder = useMemo(() => getAgentOrderForGroup(page.group), [page.group]);
  const teamHandlesText = useMemo(
    () => getTeamHandlesText(page.group, locale),
    [page.group, locale]
  );
  const groupAccentText =
    page.group === "group7"
      ? "text-indigo-300"
      : page.group === "group6"
      ? "text-teal-300"
      : page.group === "group5"
      ? "text-amber-300"
      : page.group === "group4"
      ? "text-violet-300"
      : page.group === "group3"
      ? "text-emerald-300"
      : page.group === "group2"
      ? "text-rose-300"
      : "text-sky-400";

  const [pageRecord, setPageRecord] = useState<PageRecord>(() =>
    loadPageRecord(page.id, loadLocale())
  );
  const [selectedAgent, setSelectedAgent] = useState<AgentId>("auto");
  const [settings, setSettings] = useState<LabSettings>(() => loadSettings());
  const [hasServerKey, setHasServerKey] = useState<boolean>(true);

  const [inputValue, setInputValue] = useState("");
  const [pendingFiles, setPendingFiles] = useState<EvidenceFile[]>([]);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [pipelineState, setPipelineState] = useState<ActivePipelineState | null>(null);

  const [isDraftOpen, setIsDraftOpen] = useState(false);
  const [draftInitialTab, setDraftInitialTab] = useState<ModalTab>("preview");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [savedDraftMsgId, setSavedDraftMsgId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pageRecordRef = useRef<PageRecord>(pageRecord);

  useEffect(() => {
    pageRecordRef.current = pageRecord;
  }, [pageRecord]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleChangeLocale = (next: Locale) => {
    setLocale(next);
    saveLocale(next);
  };

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  useEffect(() => {
    checkServerHealth().then((health) => {
      setHasServerKey(health.hasServerKey);
    });
  }, []);

  // Persist chatHistory, paperSections & evidenceStore separately per page URL
  useEffect(() => {
    savePageRecord(pageRecord);
  }, [pageRecord]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [inputValue]);

  useEffect(() => {
    if (pageRecord.chatHistory.length === 0 && !isStreaming) return;
    messagesEndRef.current?.scrollIntoView({ behavior: isStreaming ? "auto" : "smooth" });
  }, [pageRecord.chatHistory.length, isStreaming, pipelineState?.active]);

  const openManuscriptModal = (tab: ModalTab = "preview") => {
    setDraftInitialTab(tab);
    setIsDraftOpen(true);
  };

  const handleStopStreaming = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
    setPipelineState((prev) =>
      prev ? { ...prev, active: false, stopped: true } : prev
    );
  };

  const readValidEvidenceFiles = useCallback(
    async (fileList: File[]): Promise<EvidenceFile[]> => {
      setAttachmentError(null);
      const validFiles: EvidenceFile[] = [];

      for (const file of fileList) {
        const lower = file.name.toLowerCase();
        const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
        if (!hasValidExt) {
          setAttachmentError(t.unsupportedExtError(file.name));
          continue;
        }
        if (file.size > MAX_ATTACHMENT_BYTES) {
          setAttachmentError(t.maxFileSizeError(file.name));
          continue;
        }
        try {
          const content = await file.text();
          validFiles.push({
            id: createId("ev"),
            name: file.name,
            size: file.size,
            mimeType: file.type || "text/plain",
            content,
            addedAt: new Date().toISOString(),
          });
        } catch {
          setAttachmentError(t.readFileError(file.name));
        }
      }

      return validFiles;
    },
    [t]
  );

  const mergeEvidenceFiles = useCallback(
    (current: EvidenceFile[], incoming: EvidenceFile[]): EvidenceFile[] => {
      if (incoming.length === 0) return current;
      const byName = new Map<string, EvidenceFile>();
      for (const file of current) byName.set(file.name, file);
      for (const file of incoming) byName.set(file.name, file);
      return Array.from(byName.values()).slice(-12);
    },
    []
  );

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (fileList.length === 0) return;

    const validFiles = await readValidEvidenceFiles(fileList);
    if (validFiles.length > 0) {
      setPendingFiles((prev) => [...prev, ...validFiles].slice(0, 6));
      setPageRecord((prev) => ({
        ...prev,
        evidenceStore: mergeEvidenceFiles(prev.evidenceStore, validFiles),
      }));
      showToast(t.toastEvidenceAdded(validFiles.length));
    }
  };

  const handleUploadFromEvidenceTab = useCallback(
    async (fileList: File[]) => {
      const validFiles = await readValidEvidenceFiles(fileList);
      if (validFiles.length > 0) {
        setPageRecord((prev) => ({
          ...prev,
          evidenceStore: mergeEvidenceFiles(prev.evidenceStore, validFiles),
        }));
        showToast(t.toastEvidenceAdded(validFiles.length));
      }
    },
    [mergeEvidenceFiles, readValidEvidenceFiles, showToast, t]
  );

  const handleRemoveEvidenceFile = useCallback((fileId: string) => {
    setPageRecord((prev) => ({
      ...prev,
      evidenceStore: prev.evidenceStore.filter((item) => item.id !== fileId),
    }));
    setPendingFiles((prev) => prev.filter((item) => item.id !== fileId));
  }, []);

  /**
   * Executes one real specialist API call, strips `<paper_sections_json>` from
   * visible streaming text, and merges the structured updates into `paperSections`.
   */
  const executeSingleSpecialistCall = useCallback(
    async (params: {
      agentId: SpecialistAgentId;
      step?: number;
      totalSteps?: number;
      runId?: string;
      historyForApi: ChatMessage[];
      currentSections: PaperSections;
      evidenceStore: EvidenceFile[];
      previousStepNotes?: string;
      controller: AbortController;
    }): Promise<{
      ok: boolean;
      aborted: boolean;
      cleanText: string;
      nextSections: PaperSections;
      updatedKeys: PaperSectionKey[];
      errorMsg?: string;
    }> => {
      const assistantMsgId = createId("msg_a");
      const placeholder: ChatMessage = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        agentId: params.agentId,
        timestamp: new Date().toISOString(),
        autoCollabRunId: params.runId,
        pipelineStep: params.step,
        pipelineTotal: params.totalSteps,
      };

      setPageRecord((prev) => ({
        ...prev,
        chatHistory: [...prev.chatHistory, placeholder],
      }));

      const systemInstruction = buildStageSystemInstruction({
        page: localizedPage,
        agentId: params.agentId,
        step: params.step,
        totalSteps: params.totalSteps,
        paperSections: params.currentSections,
        evidenceStore: params.evidenceStore,
        locale,
        previousStepNotes: params.previousStepNotes,
      });

      let rawAccumulated = "";

      try {
        await sendChatStream(settings, systemInstruction, params.historyForApi, {
          signal: params.controller.signal,
          locale,
          onChunk: (chunk) => {
            rawAccumulated += chunk;
            const visibleText = stripSectionUpdateBlock(rawAccumulated);
            setPageRecord((prev) => ({
              ...prev,
              chatHistory: prev.chatHistory.map((m) =>
                m.id === assistantMsgId ? { ...m, content: visibleText } : m
              ),
            }));
          },
        });

        if (!rawAccumulated.trim()) {
          setPageRecord((prev) => ({
            ...prev,
            chatHistory: prev.chatHistory.map((m) =>
              m.id === assistantMsgId
                ? { ...m, content: t.emptyResponseError, isError: true }
                : m
            ),
          }));
          return {
            ok: false,
            aborted: false,
            cleanText: "",
            nextSections: params.currentSections,
            updatedKeys: [],
            errorMsg: t.emptyResponseError,
          };
        }

        const extracted = extractPaperSectionUpdates(rawAccumulated);
        let finalUpdates = extracted.updates;
        let finalKeys = extracted.updatedKeys;
        const cleanText = extracted.cleanText || stripSectionUpdateBlock(rawAccumulated).trim();

        if (finalKeys.length === 0 && cleanText) {
          const fallback = applySectionFallback(
            params.agentId,
            page.group,
            params.step,
            cleanText,
            params.currentSections,
            locale
          );
          finalUpdates = fallback.updates;
          finalKeys = fallback.updatedKeys;
        }

        const nextSections = mergePaperSections(params.currentSections, finalUpdates);

        setPageRecord((prev) => ({
          ...prev,
          paperSections: nextSections,
          chatHistory: prev.chatHistory.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: cleanText,
                  updatedSections: finalKeys.length > 0 ? finalKeys : undefined,
                }
              : m
          ),
        }));

        return {
          ok: true,
          aborted: false,
          cleanText,
          nextSections,
          updatedKeys: finalKeys,
        };
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          const partialVisible = stripSectionUpdateBlock(rawAccumulated).trim();
          setPageRecord((prev) => ({
            ...prev,
            chatHistory: prev.chatHistory.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content: partialVisible || t.generationStopped,
                  }
                : m
            ),
          }));
          return {
            ok: false,
            aborted: true,
            cleanText: partialVisible,
            nextSections: params.currentSections,
            updatedKeys: [],
          };
        }

        const message = err instanceof Error ? err.message : t.genericAiError;
        setPageRecord((prev) => ({
          ...prev,
          chatHistory: prev.chatHistory.map((m) =>
            m.id === assistantMsgId
              ? { ...m, content: message, isError: true }
              : m
          ),
        }));
        return {
          ok: false,
          aborted: false,
          cleanText: "",
          nextSections: params.currentSections,
          updatedKeys: [],
          errorMsg: message,
        };
      }
    },
    [locale, localizedPage, page.group, settings, t]
  );

  const sendMessage = useCallback(
    async (
      rawText: string,
      options?: {
        overrideAgent?: AgentId;
        files?: Attachment[];
        baseMessages?: ChatMessage[];
      }
    ) => {
      const text = rawText.trim();
      const files = options?.files ?? pendingFiles;
      if (!text && files.length === 0) return;
      if (isStreaming) return;

      const agentToUse: AgentId = options?.overrideAgent ?? selectedAgent;
      const effectiveText =
        text ||
        t.defaultAttachmentPrompt(
          files.map((f) => f.name).join(", "),
          page.number
        );

      const userMsg: ChatMessage = {
        id: createId("msg_u"),
        role: "user",
        content: effectiveText,
        timestamp: new Date().toISOString(),
        attachments: files.length > 0 ? files : undefined,
      };

      const snapshotRecord = pageRecordRef.current;
      const historyBase = options?.baseMessages ?? snapshotRecord.chatHistory;
      const historyForApi = [...historyBase, userMsg];
      const activeEvidence = snapshotRecord.evidenceStore;

      setPageRecord((prev) => ({
        ...prev,
        chatHistory: historyForApi,
      }));
      setInputValue("");
      setPendingFiles([]);
      setAttachmentError(null);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        if (agentToUse === "auto") {
          // REAL 4-step sequential Auto-Collab chain
          const steps = buildAutoCollabPipeline(page.group);
          const runId = createId("collab");

          setPipelineState({
            runId,
            active: true,
            stopped: false,
            steps: steps.map((s) => ({
              step: s.step,
              agentId: s.agentId,
              status: "waiting",
              updatedSections: [],
            })),
          });

          let workingSections = snapshotRecord.paperSections;
          let workingHistory = historyForApi;
          let prevNotes = "";

          for (let i = 0; i < steps.length; i++) {
            const stepCfg = steps[i];
            if (controller.signal.aborted) break;

            setPipelineState((prev) =>
              prev
                ? {
                    ...prev,
                    steps: prev.steps.map((st, idx) =>
                      idx === i ? { ...st, status: "running" } : st
                    ),
                  }
                : prev
            );

            const stepDirective: ChatMessage = {
              id: createId("msg_dir"),
              role: "user",
              timestamp: new Date().toISOString(),
              content:
                locale === "id"
                  ? `${effectiveText}\n\n[Arahan Tahap ${stepCfg.step}/4 untuk ${getLocalizedAgent(stepCfg.agentId, locale).handle}]: ${stepCfg.roleTask.id}`
                  : `${effectiveText}\n\n[Stage ${stepCfg.step}/4 Directive for ${getLocalizedAgent(stepCfg.agentId, locale).handle}]: ${stepCfg.roleTask.en}`,
            };

            const res = await executeSingleSpecialistCall({
              agentId: stepCfg.agentId,
              step: stepCfg.step,
              totalSteps: steps.length,
              runId,
              historyForApi: [...workingHistory.slice(0, -1), stepDirective],
              currentSections: workingSections,
              evidenceStore: activeEvidence,
              previousStepNotes: prevNotes,
              controller,
            });

            if (res.aborted) {
              setPipelineState((prev) =>
                prev ? { ...prev, active: false, stopped: true } : prev
              );
              break;
            }

            if (!res.ok) {
              setPipelineState((prev) =>
                prev
                  ? {
                      ...prev,
                      active: false,
                      stopped: true,
                      steps: prev.steps.map((st, idx) =>
                        idx === i ? { ...st, status: "error" } : st
                      ),
                    }
                  : prev
              );
              break;
            }

            workingSections = res.nextSections;
            prevNotes = `${getLocalizedAgent(stepCfg.agentId, locale).handle}:\n${res.cleanText.slice(0, 1800)}`;
            workingHistory = [
              ...workingHistory,
              {
                id: createId("msg_ctx"),
                role: "assistant",
                agentId: stepCfg.agentId,
                content: res.cleanText.slice(0, 3500),
                timestamp: new Date().toISOString(),
              },
            ];

            setPipelineState((prev) =>
              prev
                ? {
                    ...prev,
                    steps: prev.steps.map((st, idx) =>
                      idx === i
                        ? {
                            ...st,
                            status: "done",
                            updatedSections: res.updatedKeys,
                          }
                        : st
                    ),
                  }
                : prev
            );
          }

          setPipelineState((prev) =>
            prev ? { ...prev, active: false } : prev
          );
        } else {
          // Single Specialist (@Mention) mode: 1 API call & targeted section update
          setPipelineState(null);
          await executeSingleSpecialistCall({
            agentId: agentToUse,
            historyForApi,
            currentSections: snapshotRecord.paperSections,
            evidenceStore: activeEvidence,
            controller,
          });
        }
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setIsStreaming(false);
      }
    },
    [
      executeSingleSpecialistCall,
      isStreaming,
      locale,
      page.group,
      page.number,
      pendingFiles,
      selectedAgent,
      t,
    ]
  );

  const handleRegenerateLast = () => {
    if (isStreaming || pageRecord.chatHistory.length < 2) return;
    const msgs = [...pageRecord.chatHistory];
    let lastUserIndex = -1;
    for (let i = msgs.length - 1; i >= 0; i--) {
      if (msgs[i].role === "user") {
        lastUserIndex = i;
        break;
      }
    }
    if (lastUserIndex === -1) return;

    const lastUser = msgs[lastUserIndex];
    const lastAssistant = msgs[msgs.length - 1];
    const isAutoRun = Boolean(lastAssistant?.autoCollabRunId);
    const overrideAgent: AgentId = isAutoRun
      ? "auto"
      : lastAssistant?.agentId ?? selectedAgent;

    const priorMessages = msgs.slice(0, lastUserIndex);
    void sendMessage(lastUser.content, {
      overrideAgent,
      files: lastUser.attachments,
      baseMessages: priorMessages,
    });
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
    const agent = getLocalizedAgent(msg.agentId ?? "auto", locale);
    const stamp = new Date().toLocaleString(locale === "id" ? "id-ID" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const sectionKey: PaperSectionKey =
      msg.agentId === "PenulisNaskah"
        ? "conclusion"
        : msg.agentId === "DesainerEksperimen" ||
          msg.agentId === "DesainerUjiLapangan" ||
          msg.agentId === "DesainerUjiKlinis" ||
          msg.agentId === "AnalisKetenagakerjaan" ||
          msg.agentId === "AnalisDampakKebijakan" ||
          msg.agentId === "DesainerUjiDampak"
        ? "results_and_analysis"
        : msg.agentId === "InsinyurSistem" ||
          msg.agentId === "InsinyurKeamanan" ||
          msg.agentId === "InsinyurEdgeIoT" ||
          msg.agentId === "InsinyurKesehatanDigital" ||
          msg.agentId === "InsinyurEdTech" ||
          msg.agentId === "ArsitekTataKelola" ||
          msg.agentId === "ArsitekFinTechInklusif"
        ? "methodology_and_protocol"
        : "theoretical_framework";

    const noteBlock = `### ${t.draftContributionHeading(agent.handle, stamp)}\n\n${msg.content.trim()}`;

    setPageRecord((prev) => {
      const existing = prev.paperSections[sectionKey]?.trim();
      return {
        ...prev,
        paperSections: {
          ...prev.paperSections,
          [sectionKey]: existing ? `${existing}\n\n---\n\n${noteBlock}` : noteBlock,
        },
      };
    });
    setSavedDraftMsgId(msg.id);
    showToast(t.toastDraftAdded(page.number));
    window.setTimeout(() => {
      setSavedDraftMsgId((prev) => (prev === msg.id ? null : prev));
    }, 1800);
  };

  const handleSaveSettings = (next: LabSettings) => {
    setSettings(next);
    saveSettings(next);
    showToast(t.toastSettingsSaved);
  };

  const handleBackupImported = () => {
    setPageRecord(loadPageRecord(page.id, locale));
    showToast(t.toastBackupRestored);
  };

  const handleClearCurrentPage = () => {
    setPipelineState(null);
    setPendingFiles([]);
    setPageRecord({
      pageId: page.id,
      chatHistory: [],
      paperSections: createEmptyPaperSections(page),
      evidenceStore: [],
      updatedAt: new Date().toISOString(),
    });
    showToast(t.toastPageCleared(page.number));
  };

  const providerLabel = useMemo(() => {
    if (settings.providerMode === "local_openai") {
      return t.providerLocal(settings.localModel);
    }
    if (settings.providerMode === "custom_gemini") {
      return t.providerCustomGemini(settings.geminiModel);
    }
    return t.providerServerGemini(settings.geminiModel);
  }, [settings, t]);

  const populatedSectionCount = useMemo(
    () => countPopulatedSections(pageRecord.paperSections),
    [pageRecord.paperSections]
  );

  const sectionShortLabels = PAPER_SECTION_SHORT_LABELS[locale];
  const activeAgentObj = getLocalizedAgent(selectedAgent, locale);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[#0B0D11] text-[#E2E8F0]">
      {/* Compact Multi-Page Header (No Prev/Next Arrows) */}
      <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-2.5 border-b border-white/[0.08] bg-[#12161D]/95 px-3 backdrop-blur-sm sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="/index.html"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#0B0D11] px-2.5 text-xs font-medium whitespace-nowrap text-slate-100 transition-colors hover:border-white/[0.18] hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 sm:px-3"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden sm:inline">{t.backDirectory}</span>
            <span className="sm:hidden">{t.backShort}</span>
          </a>

          <div className="hidden h-4 w-px bg-white/[0.1] xl:block" aria-hidden="true" />

          <span className="hidden min-w-0 truncate text-xs font-medium text-slate-300 xl:inline">
            <span className={`mr-1.5 font-mono tabular-nums ${groupAccentText}`}>
              {page.number}
            </span>
            {page.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageToggle locale={locale} onChange={handleChangeLocale} />

          <div className="relative">
            <select
              aria-label={t.selectAgentAria}
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value as AgentId)}
              disabled={isStreaming}
              className="h-9 max-w-[140px] appearance-none rounded-lg border border-white/[0.09] bg-[#0B0D11] pr-7 pl-2.5 text-xs font-medium text-slate-100 transition-colors hover:border-white/[0.18] focus:border-sky-400/60 focus:outline-none disabled:opacity-60 sm:max-w-[225px] sm:pl-3"
            >
              {agentOrder.map((id) => {
                const ag = getLocalizedAgent(id, locale);
                return (
                  <option key={id} value={id} className="bg-[#12161D] text-slate-100">
                    {id === "auto" ? ag.label : ag.handle}
                  </option>
                );
              })}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>

          <button
            type="button"
            onClick={() => openManuscriptModal("preview")}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#0B0D11] px-2.5 text-xs font-medium whitespace-nowrap text-slate-100 transition-colors hover:border-sky-400/40 hover:bg-sky-500/[0.08] sm:px-3"
          >
            <FileText className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden lg:inline">{t.viewDownloadDraft}</span>
            <span className="font-mono text-[11px] text-slate-300 tabular-nums">
              (.md · {populatedSectionCount}/8)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            title={t.settingsFull}
            aria-label={t.settingsFull}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#0B0D11] text-slate-300 transition-colors hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main 100% Full-Screen Centered Conversational Workspace */}
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <div className="mx-auto w-full max-w-4xl px-4 pt-8 pb-10 sm:px-6 md:pt-12">
          {pageRecord.chatHistory.length === 0 ? (
            <section className="flex flex-col">
              <div className="mb-8 border-b border-white/[0.08] pb-7">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                  <span className={`font-mono tabular-nums ${groupAccentText}`}>
                    {groupInfo.shortLabel} · {t.projectLabel} {page.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{groupInfo.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.domain}</span>
                </div>

                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl leading-[1.22]">
                  {page.title}
                </h1>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  {localizedPage.summary}
                </p>
              </div>

              <div className="mb-8">
                <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                  <span className={`font-medium ${groupAccentText}`}>
                    {t.researchTeam}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{teamHandlesText}</span>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-[#12161D] px-5 py-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  <MarkdownRenderer
                    content={localizedPage.welcomeMessage}
                    copyLabel={t.copyCodeBtn}
                    copiedLabel={t.copiedBtn}
                  />
                </div>
              </div>

              <div>
                <div className="mb-3 flex flex-col gap-1">
                  <p className="text-xs font-medium text-slate-300">
                    {t.starterPromptsTitle}
                  </p>
                  <p className="text-xs text-slate-500">
                    {selectedAgent === "auto"
                      ? t.starterPromptsAutoHint
                      : t.starterPromptsSingleHint(activeAgentObj.handle)}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {localizedPage.starterPrompts.map((starter) => {
                    const agent = getLocalizedAgent(starter.agentId, locale);
                    return (
                      <button
                        key={starter.id}
                        type="button"
                        onClick={() => {
                          // Respect active dropdown: if "auto" is selected, run full 4-agent sequential Auto-Collab!
                          void sendMessage(starter.prompt, {
                            overrideAgent: selectedAgent,
                          });
                        }}
                        className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12161D] p-4 text-left transition-colors hover:border-sky-400/45 hover:bg-[#161B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <span className={agent.accentText}>
                              {selectedAgent === "auto"
                                ? `${locale === "id" ? "4-Agen" : "4-Agent"} · ${starter.category}`
                                : agent.handle}
                            </span>
                            {selectedAgent !== "auto" && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{starter.category}</span>
                              </>
                            )}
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
              <div className="border-b border-white/[0.07] pb-4">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                  <span className={`font-mono tabular-nums ${groupAccentText}`}>
                    {groupInfo.shortLabel} · {t.projectLabel} {page.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{page.domain}</span>
                </div>
                <h1 className="mt-1 text-lg font-semibold leading-snug text-slate-100">
                  {page.title}
                </h1>
              </div>

              {pageRecord.chatHistory.map((msg, idx) => {
                const isLastMessage = idx === pageRecord.chatHistory.length - 1;
                if (msg.role === "user") {
                  return (
                    <article key={msg.id} className="flex justify-end">
                      <div className="max-w-[88%] rounded-2xl border border-white/[0.08] bg-[#181E29] px-4.5 py-3 text-sm leading-relaxed text-slate-100 sm:max-w-[78%] sm:text-[15px]">
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                        {msg.attachments && msg.attachments.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/[0.08] pt-2 text-xs text-slate-300">
                            {msg.attachments.map((att) => (
                              <span
                                key={att.id}
                                className="inline-flex items-center gap-1 font-mono text-[11px]"
                              >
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

                const agent = getLocalizedAgent(msg.agentId ?? "auto", locale);
                const isCurrentlyStreaming = isStreaming && isLastMessage;
                const updatedLabelList = msg.updatedSections
                  ?.map((k) => sectionShortLabels[k])
                  .join(", ");

                return (
                  <article key={msg.id} className="group flex flex-col">
                    <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                      <span className={`font-medium ${agent.accentText}`}>
                        {agent.handle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{agent.role}</span>
                      {msg.pipelineStep && msg.pipelineTotal && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[11px] text-slate-300 tabular-nums">
                            {t.autoCollabStepLabel(msg.pipelineStep, msg.pipelineTotal)}
                          </span>
                        </>
                      )}
                    </div>

                    <div
                      className={
                        msg.isError
                          ? "rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                          : "min-w-0"
                      }
                    >
                      {msg.content ? (
                        <MarkdownRenderer
                          content={msg.content}
                          copyLabel={t.copyCodeBtn}
                          copiedLabel={t.copiedBtn}
                        />
                      ) : isCurrentlyStreaming ? (
                        <div className="flex items-center gap-2 py-2 text-sm text-slate-400">
                          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-sky-400" />
                          <span>{t.generating}</span>
                        </div>
                      ) : null}
                    </div>

                    {updatedLabelList && !msg.isError && (
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1.5 text-[11px] text-emerald-200/90">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>
                            {t.updatedSectionsLabel}{" "}
                            <strong className="font-medium text-emerald-100">
                              {updatedLabelList}
                            </strong>
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => openManuscriptModal("sections")}
                          className="font-medium text-emerald-300 underline-offset-2 hover:underline"
                        >
                          {t.draftSectionsTab}
                        </button>
                      </div>
                    )}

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
                              <span>{t.copiedBtn}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{t.copyBtn}</span>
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
                              <span>{t.savedToDraft}</span>
                            </>
                          ) : (
                            <>
                              <FilePlus2 className="h-3.5 w-3.5" />
                              <span>{t.saveToDraft}</span>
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
                            <span>{t.regenerate}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}

              {/* Live 4-Step Auto-Collab Pipeline Progress Tracker */}
              {pipelineState && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-white/[0.09] bg-[#12161D] p-4"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-100">
                      {pipelineState.active ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                      ) : pipelineState.stopped ? (
                        <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      )}
                      <span>
                        {pipelineState.active
                          ? t.autoCollabRunning
                          : pipelineState.stopped
                          ? t.autoCollabStopped
                          : t.autoCollabDone}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => openManuscriptModal("preview")}
                      className="text-sky-400 hover:text-sky-300"
                    >
                      {t.viewDownloadDraft} (.md)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {pipelineState.steps.map((st) => {
                      const ag = getLocalizedAgent(st.agentId, locale);
                      const statusLabel =
                        st.status === "running"
                          ? t.autoCollabWorking
                          : st.status === "done"
                          ? t.autoCollabCompleted
                          : st.status === "error"
                          ? t.autoCollabFailed
                          : t.autoCollabWaiting;
                      return (
                        <div
                          key={st.step}
                          className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                            st.status === "running"
                              ? "border-sky-400/50 bg-sky-500/[0.08]"
                              : st.status === "done"
                              ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                              : st.status === "error"
                              ? "border-rose-500/35 bg-rose-500/[0.08]"
                              : "border-white/[0.07] bg-[#0B0D11]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                              {st.step}/4
                            </span>
                            <span
                              className={
                                st.status === "running"
                                  ? "text-sky-300"
                                  : st.status === "done"
                                  ? "text-emerald-300"
                                  : st.status === "error"
                                  ? "text-rose-300"
                                  : "text-slate-500"
                              }
                            >
                              {statusLabel}
                            </span>
                          </div>
                          <p className={`mt-1 truncate font-medium ${ag.accentText}`}>
                            {ag.handle}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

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
                aria-label={t.removeAttachmentAria}
                className="text-rose-200/80 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Persistent Evidence Store Compact Bar */}
          {pageRecord.evidenceStore.length > 0 && (
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openManuscriptModal("evidence")}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-sky-300 hover:text-sky-200"
              >
                <Database className="h-3 w-3" />
                <span>{t.evidenceStoredLabel(pageRecord.evidenceStore.length)}</span>
              </button>
              {pageRecord.evidenceStore.map((ev) => (
                <div
                  key={ev.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#151A23] px-2 py-1 text-[11px] text-slate-200"
                >
                  <Paperclip className="h-3 w-3 text-sky-400" />
                  <span className="max-w-[160px] truncate font-mono">{ev.name}</span>
                  <span className="text-slate-500">{formatBytes(ev.size)}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveEvidenceFile(ev.id)}
                    aria-label={`${t.removeAttachmentAria} ${ev.name}`}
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
              title={t.attachTitle}
              aria-label={t.attachAria}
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
              placeholder={t.composerPlaceholder(
                page.number,
                activeAgentObj.handle
              )}
              className="max-h-[180px] min-h-[40px] flex-1 resize-none bg-transparent py-2 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-[15px]"
            />

            {isStreaming ? (
              <button
                type="button"
                onClick={handleStopStreaming}
                aria-label={t.stopGenerationAria}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-950 transition-colors hover:bg-white"
              >
                <Square className="h-4 w-4 fill-current" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void sendMessage(inputValue)}
                disabled={!inputValue.trim() && pendingFiles.length === 0}
                aria-label={t.sendMessageAria}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-slate-500"
              >
                <ArrowUp className="h-4.5 w-4.5" />
              </button>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
            <span>
              {t.attachmentsHint}{" "}
              <code className="text-slate-400">.txt .md .csv .jsonl</code> ·{" "}
              {t.storedPerUrl} <code className="text-slate-400">{page.path}</code>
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

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/[0.12] bg-[#181E29] px-4 py-2 text-xs font-medium text-slate-100 shadow-xl"
        >
          {toast}
        </div>
      )}

      <DraftDrawer
        isOpen={isDraftOpen}
        initialTab={draftInitialTab}
        locale={locale}
        page={page}
        paperSections={pageRecord.paperSections}
        evidenceStore={pageRecord.evidenceStore}
        onChangeSection={(key, value) =>
          setPageRecord((prev) => ({
            ...prev,
            paperSections: { ...prev.paperSections, [key]: value },
          }))
        }
        onResetSections={() =>
          setPageRecord((prev) => ({
            ...prev,
            paperSections: createEmptyPaperSections(page),
          }))
        }
        onUploadEvidence={handleUploadFromEvidenceTab}
        onRemoveEvidence={handleRemoveEvidenceFile}
        onClose={() => setIsDraftOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        locale={locale}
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
