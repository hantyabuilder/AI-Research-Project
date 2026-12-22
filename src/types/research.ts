export type ResearchGroupId = "group1" | "group2" | "group3" | "group4" | "group5" | "group6" | "group7";

export type AgentId =
  | "auto"
  | "ArsitekTeori"
  | "InsinyurSistem"
  | "InsinyurKeamanan"
  | "DesainerEksperimen"
  | "IlmuwanAgroIklim"
  | "InsinyurEdgeIoT"
  | "DesainerUjiLapangan"
  | "IlmuwanBioKlinis"
  | "InsinyurKesehatanDigital"
  | "DesainerUjiKlinis"
  | "ArsitekPedagogi"
  | "InsinyurEdTech"
  | "AnalisKetenagakerjaan"
  | "PakarHukumRegulasi"
  | "ArsitekTataKelola"
  | "AnalisDampakKebijakan"
  | "EkonomPembangunan"
  | "ArsitekFinTechInklusif"
  | "DesainerUjiDampak"
  | "PenulisNaskah";

export type SpecialistAgentId = Exclude<AgentId, "auto">;

export interface AgentProfile {
  id: AgentId;
  handle: string;
  label: string;
  role: string;
  shortDesc: string;
  accentText: string;
  systemPrompt: string;
}

export interface StarterPrompt {
  id: string;
  agentId: SpecialistAgentId;
  category: string;
  label: string;
  prompt: string;
}

export interface ResearchPage {
  id: string; // page_01 .. page_140
  number: string; // "01" .. "20" within its group
  group: ResearchGroupId;
  slug: string; // e.g. "sub-byte-quantization"
  path: string; // e.g. "/sub-byte-quantization.html"
  title: string;
  shortTitle: string;
  domain: string;
  summary: string;
  welcomeMessage: string;
  starterPrompts: StarterPrompt[];
}

export type PaperSectionKey =
  | "title"
  | "abstract"
  | "introduction"
  | "theoretical_framework"
  | "methodology_and_protocol"
  | "results_and_analysis"
  | "conclusion"
  | "references";

export interface PaperSections {
  title: string;
  abstract: string;
  introduction: string;
  theoretical_framework: string;
  methodology_and_protocol: string;
  results_and_analysis: string;
  conclusion: string;
  references: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  content: string;
}

export interface EvidenceFile extends Attachment {
  addedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  agentId?: AgentId;
  timestamp: string;
  attachments?: Attachment[];
  isError?: boolean;
  autoCollabRunId?: string;
  pipelineStep?: number; // 1..4
  pipelineTotal?: number; // 4
  updatedSections?: PaperSectionKey[];
}

export interface PageRecord {
  pageId: string;
  chatHistory: ChatMessage[];
  paperSections: PaperSections;
  evidenceStore: EvidenceFile[];
  updatedAt: string;
}

export type ProviderMode = "server_gemini" | "custom_gemini" | "local_openai";

export interface LabSettings {
  providerMode: ProviderMode;
  geminiModel: string;
  customGeminiKey: string;
  localBaseUrl: string;
  localModel: string;
  localApiKey: string;
}

export interface BackupPayload {
  schemaVersion: 2;
  app: "OpenResearch Multi-Agent Lab";
  exportedAt: string;
  pages: Record<string, PageRecord>;
}
