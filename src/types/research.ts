export type AgentId =
  | "auto"
  | "ArsitekTeori"
  | "InsinyurSistem"
  | "DesainerEksperimen"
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
  id: string; // page_01 .. page_20
  number: string; // "01" .. "20"
  slug: string; // e.g. "sub-byte-quantization"
  path: string; // e.g. "/sub-byte-quantization.html"
  title: string;
  shortTitle: string;
  domain: string;
  summary: string;
  welcomeMessage: string;
  starterPrompts: StarterPrompt[];
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  agentId?: AgentId;
  timestamp: string;
  attachments?: Attachment[];
  isError?: boolean;
}

export interface PageRecord {
  pageId: string;
  messages: ChatMessage[];
  draft: string;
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
  schemaVersion: 1;
  app: "Group 1 Research Lab";
  exportedAt: string;
  pages: Record<string, PageRecord>;
}
