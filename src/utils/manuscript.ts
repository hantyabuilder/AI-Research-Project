import { RESEARCH_GROUPS, buildSystemInstruction, getAgentOrderForGroup } from "../data/agents";
import type {
  AgentId,
  EvidenceFile,
  PaperSectionKey,
  PaperSections,
  ResearchGroupId,
  ResearchPage,
  SpecialistAgentId,
} from "../types/research";
import type { Locale } from "./i18n";

export const PAPER_SECTION_KEYS: PaperSectionKey[] = [
  "title",
  "abstract",
  "introduction",
  "theoretical_framework",
  "methodology_and_protocol",
  "results_and_analysis",
  "conclusion",
  "references",
];

export const PAPER_SECTION_LABELS: Record<Locale, Record<PaperSectionKey, string>> = {
  en: {
    title: "Title",
    abstract: "Abstract",
    introduction: "1. Introduction",
    theoretical_framework: "2. Theoretical Framework & Related Work",
    methodology_and_protocol: "3. Architecture, Methodology & Experimental Protocol",
    results_and_analysis: "4. Results, Tables & Analysis",
    conclusion: "5. Conclusion & Future Work",
    references: "References",
  },
  id: {
    title: "Judul",
    abstract: "Abstrak",
    introduction: "1. Pendahuluan",
    theoretical_framework: "2. Landasan Teori & Tinjauan Pustaka",
    methodology_and_protocol: "3. Arsitektur, Metodologi & Protokol Eksperimen",
    results_and_analysis: "4. Hasil, Tabel Uji & Analisis",
    conclusion: "5. Kesimpulan & Riset Lanjutan",
    references: "Daftar Pustaka",
  },
};

export const PAPER_SECTION_SHORT_LABELS: Record<Locale, Record<PaperSectionKey, string>> = {
  en: {
    title: "Title",
    abstract: "Abstract",
    introduction: "Introduction",
    theoretical_framework: "Theoretical Framework",
    methodology_and_protocol: "Methodology & Protocol",
    results_and_analysis: "Results & Analysis",
    conclusion: "Conclusion",
    references: "References",
  },
  id: {
    title: "Judul",
    abstract: "Abstrak",
    introduction: "Pendahuluan",
    theoretical_framework: "Landasan Teori",
    methodology_and_protocol: "Metodologi & Protokol",
    results_and_analysis: "Hasil & Analisis",
    conclusion: "Kesimpulan",
    references: "Referensi",
  },
};

export function createEmptyPaperSections(page: ResearchPage): PaperSections {
  return {
    title: page.title,
    abstract: "",
    introduction: "",
    theoretical_framework: "",
    methodology_and_protocol: "",
    results_and_analysis: "",
    conclusion: "",
    references: "",
  };
}

export function normalizePaperSections(
  raw: unknown,
  page: ResearchPage
): PaperSections {
  const base = createEmptyPaperSections(page);
  if (!raw || typeof raw !== "object") return base;
  const obj = raw as Record<string, unknown>;
  for (const key of PAPER_SECTION_KEYS) {
    if (typeof obj[key] === "string") {
      if (key === "title" && !obj[key].trim()) continue;
      base[key] = obj[key];
    }
  }
  return base;
}

export function countPopulatedSections(sections: PaperSections): number {
  let count = 0;
  for (const key of PAPER_SECTION_KEYS) {
    if (sections[key]?.trim().length > 0) count++;
  }
  return count;
}

export function hasManuscriptBody(sections: PaperSections): boolean {
  return PAPER_SECTION_KEYS.some(
    (key) => key !== "title" && sections[key]?.trim().length > 0
  );
}

export function assembleFullManuscript(
  sections: PaperSections,
  page: ResearchPage,
  locale: Locale
): string {
  const labels = PAPER_SECTION_LABELS[locale];
  const groupInfo = RESEARCH_GROUPS[page.group];
  const placeholder =
    locale === "id"
      ? "*[Belum disusun — jalankan agen terkait atau Mode Semua Tim Agen (Auto-Collab) untuk mengisi bab ini.]*"
      : "*[Not drafted yet — run the corresponding specialist or All Agents (Auto-Collab) mode to populate this section.]*";

  const title = sections.title.trim() || page.title;
  const metaHeader =
    locale === "id"
      ? `> **Laboratorium:** OpenResearch Multi-Agent Lab  \n> **Kategori:** ${groupInfo.shortLabel} — ${groupInfo.label}  \n> **Domain:** ${page.domain} · **Proyek:** ${page.number} · **URL:** \`${page.path}\``
      : `> **Lab:** OpenResearch Multi-Agent Lab  \n> **Category:** ${groupInfo.shortLabel} — ${groupInfo.label}  \n> **Domain:** ${page.domain} · **Project:** ${page.number} · **URL:** \`${page.path}\``;

  const bodyParts = PAPER_SECTION_KEYS.filter((k) => k !== "title").map((key) => {
    const content = sections[key]?.trim() || placeholder;
    return `## ${labels[key]}\n\n${content}`;
  });

  return `# ${title}\n\n${metaHeader}\n\n---\n\n${bodyParts.join("\n\n---\n\n")}\n`;
}

export interface AutoCollabStep {
  step: number; // 1..4
  agentId: SpecialistAgentId;
  targetSections: PaperSectionKey[];
  roleTask: Record<Locale, string>;
}

/**
 * Returns the real 4-step sequential Auto-Collab pipeline for any group (Groups 1–5).
 * For Group 1, exact order is:
 * 1. @ArsitekTeori -> abstract, introduction, theoretical_framework
 * 2. @InsinyurSistem -> methodology_and_protocol (technical architecture, algorithms, implementation)
 * 3. @DesainerEksperimen -> methodology_and_protocol, results_and_analysis (uses evidenceStore!)
 * 4. @PenulisNaskah -> polishes all sections + conclusion + references
 */
export function buildAutoCollabPipeline(group: ResearchGroupId): AutoCollabStep[] {
  const ordered = getAgentOrderForGroup(group).filter(
    (id): id is SpecialistAgentId => id !== "auto"
  );
  const [theoryId, systemsId, experimentId, writerId] = ordered;

  return [
    {
      step: 1,
      agentId: theoryId,
      targetSections: ["abstract", "introduction", "theoretical_framework"],
      roleTask: {
        en: "Dissect theoretical foundations, mathematical formulations (LaTeX), problem scope, and literature framing.",
        id: "Membedah landasan teori, formulasi matematika (LaTeX), rumusan masalah, dan tinjauan pustaka.",
      },
    },
    {
      step: 2,
      agentId: systemsId,
      targetSections: ["methodology_and_protocol"],
      roleTask: {
        en: "Design technical architecture, algorithms, system constraints, and runnable implementation details.",
        id: "Merancang arsitektur teknis, algoritma, batasan sistem, dan detail implementasi siap jalan.",
      },
    },
    {
      step: 3,
      agentId: experimentId,
      targetSections: ["methodology_and_protocol", "results_and_analysis"],
      roleTask: {
        en: "Build experimental protocol, evaluation metrics, test tables, and benchmark scripts using real numbers from evidenceStore when present.",
        id: "Menyusun protokol eksperimen, metrik evaluasi, tabel uji, dan skrip pengujian (wajib memakai angka dari evidenceStore bila tersedia).",
      },
    },
    {
      step: 4,
      agentId: writerId,
      targetSections: [
        "title",
        "abstract",
        "introduction",
        "theoretical_framework",
        "methodology_and_protocol",
        "results_and_analysis",
        "conclusion",
        "references",
      ],
      roleTask: {
        en: "Synthesize and polish all manuscript sections into formal scientific prose, complete conclusion and references, and ensure download readiness.",
        id: "Menyunting seluruh bab menjadi naskah ilmiah formal yang koheren, menyusun kesimpulan serta daftar pustaka, dan menyiapkan dokumen siap unduh.",
      },
    },
  ];
}

export function getAgentTargetSections(
  agentId: AgentId,
  group: ResearchGroupId
): PaperSectionKey[] {
  const pipeline = buildAutoCollabPipeline(group);
  const match = pipeline.find((s) => s.agentId === agentId);
  if (match) return match.targetSections;
  return ["abstract", "introduction", "theoretical_framework"];
}

export function buildEvidenceContextBlock(
  evidenceStore: EvidenceFile[],
  locale: Locale
): string {
  if (!evidenceStore || evidenceStore.length === 0) {
    return locale === "id"
      ? "Belum ada file data/log di `evidenceStore`. JANGAN mengarang angka eksperimen nyata — gunakan placeholder `[MEASURED_VALUE]` pada tabel hasil."
      : "No data/log files are currently in `evidenceStore`. Do NOT fabricate experimental numbers — use `[MEASURED_VALUE]` placeholders in result tables.";
  }

  const perFileBudget = Math.max(2500, Math.floor(14000 / evidenceStore.length));
  return evidenceStore
    .map((file, idx) => {
      const clipped = file.content.slice(0, perFileBudget);
      const truncatedNote =
        file.content.length > perFileBudget ? "\n... [truncated]" : "";
      return `<evidence_file index="${idx + 1}" name="${file.name}" bytes="${file.size}">\n${clipped}${truncatedNote}\n</evidence_file>`;
    })
    .join("\n\n");
}

function summarizeSectionsForPrompt(sections: PaperSections): string {
  const chunks: string[] = [];
  for (const key of PAPER_SECTION_KEYS) {
    const val = sections[key]?.trim();
    if (!val) continue;
    const limit = key === "references" ? 1800 : 3200;
    const clipped = val.length > limit ? `${val.slice(0, limit)}\n...[truncated]` : val;
    chunks.push(`### ${key}\n${clipped}`);
  }
  return chunks.length > 0 ? chunks.join("\n\n") : "(All body sections are currently empty.)";
}

export function buildStageSystemInstruction(params: {
  page: ResearchPage;
  agentId: SpecialistAgentId;
  step?: number;
  totalSteps?: number;
  paperSections: PaperSections;
  evidenceStore: EvidenceFile[];
  locale: Locale;
  previousStepNotes?: string;
}): string {
  const {
    page,
    agentId,
    step,
    totalSteps,
    paperSections,
    evidenceStore,
    locale,
    previousStepNotes,
  } = params;

  const baseInstruction = buildSystemInstruction(page, agentId, locale);
  const targetKeys = getAgentTargetSections(agentId, page.group);
  const targetList = targetKeys.join(", ");
  const currentStateBlock = summarizeSectionsForPrompt(paperSections);
  const evidenceBlock = buildEvidenceContextBlock(evidenceStore, locale);
  const isStep4Writer = step === 4 || agentId === "PenulisNaskah";
  const isStep2Systems = step === 2;
  const isStep3Experiment = step === 3;

  const sectionRulesEn = isStep4Writer
    ? `You are editing the **full scientific manuscript** in \`paperSections\`.
- Harmonize terminology, notation, and claims across ALL sections (\`title\`, \`abstract\`, \`introduction\`, \`theoretical_framework\`, \`methodology_and_protocol\`, \`results_and_analysis\`).
- Write a crisp \`conclusion\` (key contributions, limitations, future work) and an honest \`references\` section (cite only real, well-known foundational works without inventing DOIs/pages; use \`[CITATION_NEEDED]\` for unverified specifics).
- If \`evidenceStore\` contains files, verify that every numeric claim matches those files exactly.`
    : isStep2Systems
      ? `Focus your technical contribution on architecture, algorithms, memory/compute trade-offs, and runnable implementation details.
- In \`methodology_and_protocol\`, preserve any existing experimental protocol subsection if already drafted, and provide a complete **System Architecture & Implementation** subsection.`
      : isStep3Experiment
        ? `Focus your contribution on experimental protocol, baselines, metrics, ablation matrix, test tables, and evaluation scripts.
- **CRITICAL:** If \`evidenceStore\` contains attached data/log files, analyze them accurately and cite their exact numbers in \`results_and_analysis\`. If empty, mark unmeasured cells as \`[MEASURED_VALUE]\` without fabricating numbers.
- In \`methodology_and_protocol\`, preserve the technical architecture from the previous step and integrate the **Experimental Protocol & Evaluation Metrics** subsection cleanly.`
        : `Focus your contribution on theoretical foundations, formal mathematical derivations (LaTeX), problem formulation, and literature framing, updating \`abstract\`, \`introduction\`, and \`theoretical_framework\`.`;

  const sectionRulesId = isStep4Writer
    ? `Anda menyunting **seluruh naskah ilmiah** pada \`paperSections\`.
- Selaraskan terminologi, notasi matematis, dan klaim di seluruh bab (\`title\`, \`abstract\`, \`introduction\`, \`theoretical_framework\`, \`methodology_and_protocol\`, \`results_and_analysis\`).
- Susun \`conclusion\` yang tajam (kontribusi, keterbatasan, riset lanjutan) dan \`references\` yang jujur (hanya rujukan fundamental nyata tanpa mengarang DOI/halaman; gunakan \`[CITATION_NEEDED]\` bila belum terverifikasi).
- Bila \`evidenceStore\` berisi file data, pastikan semua angka cocok persis dengan file tersebut.`
    : isStep2Systems
      ? `Fokuskan kontribusi pada arsitektur teknis, algoritma, estimasi komputasi/memori, dan detail implementasi siap jalan.
- Pada \`methodology_and_protocol\`, pertahankan sub-bab protokol eksperimen bila sudah ada, dan sajikan sub-bab **Arsitektur Sistem & Implementasi** secara lengkap.`
      : isStep3Experiment
        ? `Fokuskan kontribusi pada protokol eksperimen, baseline, metrik evaluasi, matriks ablation, tabel uji, dan skrip pengujian.
- **WAJIB:** Jika \`evidenceStore\` berisi file data/log, ekstrak dan gunakan angka nyata dari file tersebut pada \`results_and_analysis\`. Jika kosong, gunakan \`[MEASURED_VALUE]\` dan jangan mengarang angka hasil uji.
- Pada \`methodology_and_protocol\`, pertahankan arsitektur teknis dari agen sebelumnya dan integrasikan sub-bab **Protokol Eksperimen & Metrik Evaluasi** dengan rapi.`
        : `Fokuskan kontribusi pada landasan teori, penurunan rumus matematika (LaTeX), rumusan masalah, dan tinjauan pustaka untuk memperbarui \`abstract\`, \`introduction\`, dan \`theoretical_framework\`.`;

  const jsonInstruction =
    locale === "id"
      ? `## Pembaruan Otomatis \`paperSections\` (WAJIB)
1. Tulis jawaban naratif/teknis yang tajam dan lengkap dalam Markdown + LaTeX untuk dibaca peneliti di jendela chatbox.
2. Di **PALING AKHIR** respons Anda, sertakan tepat satu blok XML berisi JSON valid (UTF-8, escape newline sebagai \`\\n\`, escape backslash LaTeX sebagai \`\\\\\`) untuk memperbarui bab: **${targetList}**.
Format persis:
<paper_sections_json>
{
${targetKeys.map((k) => `  "${k}": "..."`).join(",\n")}
}
</paper_sections_json>
Jangan letakkan teks apa pun setelah \`</paper_sections_json>\`.`
      : `## Automatic \`paperSections\` Update (REQUIRED)
1. First, write your full, readable Markdown + LaTeX analysis for the researcher in the chatbox.
2. At the **VERY END** of your response, append exactly one XML block containing valid JSON (escape newlines as \`\\n\` and LaTeX backslashes as \`\\\\\`) updating these keys: **${targetList}**.
Exact format:
<paper_sections_json>
{
${targetKeys.map((k) => `  "${k}": "..."`).join(",\n")}
}
</paper_sections_json>
Do not output any text after \`</paper_sections_json>\`.`;

  const stepLine =
    step && totalSteps
      ? locale === "id"
        ? `**Tahap Auto-Collab:** Langkah ${step} dari ${totalSteps}`
        : `**Auto-Collab Stage:** Step ${step} of ${totalSteps}`
      : locale === "id"
        ? `**Mode:** Spesialis Tunggal`
        : `**Mode:** Single Specialist`;

  const prevBlock = previousStepNotes?.trim()
    ? `\n\n## ${
        locale === "id" ? "Konteks Ringkas Langkah Sebelumnya" : "Previous Step Hand-off"
      }\n${previousStepNotes.slice(0, 3500)}`
    : "";

  return `${baseInstruction}

---
## ${locale === "id" ? "Status Penyusunan Naskah" : "Manuscript Pipeline Status"}
${stepLine}
${locale === "id" ? sectionRulesId : sectionRulesEn}

## ${locale === "id" ? "Isi \`evidenceStore\` Halaman Ini" : "Current Page \`evidenceStore\`"}
${evidenceBlock}

## ${locale === "id" ? "Isi \`paperSections\` Saat Ini" : "Current \`paperSections\` Snapshot"}
${currentStateBlock}${prevBlock}

${jsonInstruction}`;
}

const SECTION_TAG_OPEN = "<paper_sections_json>";
const SECTION_TAG_CLOSE = "</paper_sections_json>";

/**
 * Strips the `<paper_sections_json>...</paper_sections_json>` block from streaming
 * or completed assistant text so raw JSON never clutters the chat UI.
 */
export function stripSectionUpdateBlock(rawText: string): string {
  const openIdx = rawText.indexOf(SECTION_TAG_OPEN);
  if (openIdx === -1) {
    // Also hide a partial opening tag at the very end while streaming
    const partialMatch = rawText.match(/<p(?:a(?:p(?:e(?:r(?:_(?:s(?:e(?:c(?:t(?:i(?:o(?:n(?:s(?:_(?:j(?:s(?:o(?:n)?)?)?)?)?)?)?)?)?)?)?)?)?)?)?)?)?)?$/);
    if (partialMatch && partialMatch.index !== undefined) {
      return rawText.slice(0, partialMatch.index).trimEnd();
    }
    return rawText;
  }
  return rawText.slice(0, openIdx).trimEnd();
}

export function extractPaperSectionUpdates(rawText: string): {
  cleanText: string;
  updates: Partial<PaperSections>;
  updatedKeys: PaperSectionKey[];
} {
  const openIdx = rawText.indexOf(SECTION_TAG_OPEN);
  if (openIdx === -1) {
    return { cleanText: rawText.trim(), updates: {}, updatedKeys: [] };
  }

  const cleanText = rawText.slice(0, openIdx).trim();
  const afterOpen = rawText.slice(openIdx + SECTION_TAG_OPEN.length);
  const closeIdx = afterOpen.indexOf(SECTION_TAG_CLOSE);
  const rawPayload = (closeIdx === -1 ? afterOpen : afterOpen.slice(0, closeIdx))
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!rawPayload) {
    return { cleanText, updates: {}, updatedKeys: [] };
  }

  const tryParse = (candidate: string): Record<string, unknown> | null => {
    try {
      const parsed = JSON.parse(candidate) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  };

  let parsed = tryParse(rawPayload);
  if (!parsed) {
    // Attempt extracting outermost JSON braces if extra commentary snuck in
    const start = rawPayload.indexOf("{");
    const end = rawPayload.lastIndexOf("}");
    if (start !== -1 && end > start) {
      parsed = tryParse(rawPayload.slice(start, end + 1));
    }
  }

  if (!parsed) {
    return { cleanText, updates: {}, updatedKeys: [] };
  }

  const updates: Partial<PaperSections> = {};
  const updatedKeys: PaperSectionKey[] = [];
  for (const key of PAPER_SECTION_KEYS) {
    const val = parsed[key];
    if (typeof val === "string" && val.trim().length > 0) {
      updates[key] = val.trim();
      updatedKeys.push(key);
    }
  }

  return { cleanText, updates, updatedKeys };
}

export function mergePaperSections(
  current: PaperSections,
  updates: Partial<PaperSections>
): PaperSections {
  const next: PaperSections = { ...current };
  for (const key of PAPER_SECTION_KEYS) {
    const incoming = updates[key];
    if (typeof incoming === "string" && incoming.trim().length > 0) {
      next[key] = incoming.trim();
    }
  }
  return next;
}

/**
 * Fallback if a model (e.g. small local llama.cpp model) omits the structured
 * `<paper_sections_json>` block. Ensures `paperSections` still progresses cleanly.
 */
export function applySectionFallback(
  agentId: AgentId,
  group: ResearchGroupId,
  step: number | undefined,
  cleanText: string,
  current: PaperSections,
  locale: Locale
): { updates: Partial<PaperSections>; updatedKeys: PaperSectionKey[] } {
  const trimmed = cleanText.trim();
  if (!trimmed) return { updates: {}, updatedKeys: [] };

  const pipeline = buildAutoCollabPipeline(group);
  const effectiveStep =
    step ?? (pipeline.find((s) => s.agentId === agentId)?.step || 1);

  if (effectiveStep === 1) {
    return {
      updates: {
        theoretical_framework: trimmed,
        ...(current.abstract.trim()
          ? {}
          : { abstract: trimmed.slice(0, 800) }),
        ...(current.introduction.trim()
          ? {}
          : { introduction: trimmed.slice(0, 1400) }),
      },
      updatedKeys: [
        ...(!current.abstract.trim() ? (["abstract"] as PaperSectionKey[]) : []),
        ...(!current.introduction.trim() ? (["introduction"] as PaperSectionKey[]) : []),
        "theoretical_framework",
      ],
    };
  }

  if (effectiveStep === 2) {
    const heading =
      locale === "id"
        ? "### Arsitektur Teknis & Implementasi"
        : "### Technical Architecture & Implementation";
    const merged = current.methodology_and_protocol.trim()
      ? `${current.methodology_and_protocol.trim()}\n\n${heading}\n\n${trimmed}`
      : `${heading}\n\n${trimmed}`;
    return {
      updates: { methodology_and_protocol: merged },
      updatedKeys: ["methodology_and_protocol"],
    };
  }

  if (effectiveStep === 3) {
    const heading =
      locale === "id"
        ? "### Protokol Eksperimen & Metrik Evaluasi"
        : "### Experimental Protocol & Evaluation Metrics";
    const updatedMethod = current.methodology_and_protocol.trim()
      ? `${current.methodology_and_protocol.trim()}\n\n${heading}\n\n${trimmed}`
      : `${heading}\n\n${trimmed}`;
    return {
      updates: {
        methodology_and_protocol: updatedMethod,
        results_and_analysis: trimmed,
      },
      updatedKeys: ["methodology_and_protocol", "results_and_analysis"],
    };
  }

  return {
    updates: {
      conclusion: trimmed,
    },
    updatedKeys: ["conclusion"],
  };
}
