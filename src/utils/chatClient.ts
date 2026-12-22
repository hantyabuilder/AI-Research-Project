import type { Attachment, ChatMessage, LabSettings } from "../types/research";

interface StreamCallbacks {
  onChunk: (text: string) => void;
  signal: AbortSignal;
}

function normalizeLocalUrl(rawUrl: string): string {
  return rawUrl.trim().replace(/\/+$/, "");
}

function formatMessageWithAttachments(msg: ChatMessage): string {
  if (!msg.attachments || msg.attachments.length === 0) {
    return msg.content;
  }
  const filesBlock = msg.attachments
    .map(
      (file: Attachment) =>
        `\n\n<lampiran nama="${file.name}">\n${file.content.slice(0, 20000)}\n</lampiran>`
    )
    .join("");
  return `${msg.content}${filesBlock}`;
}

async function streamFromGeminiProxy(
  settings: LabSettings,
  systemInstruction: string,
  messages: ChatMessage[],
  callbacks: StreamCallbacks
): Promise<void> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (settings.providerMode === "custom_gemini" && settings.customGeminiKey.trim()) {
    headers["x-gemini-api-key"] = settings.customGeminiKey.trim();
  }

  const payload = {
    model: settings.geminiModel || "gemini-helium",
    systemInstruction,
    messages: messages
      .filter((m) => !m.isError)
      .map((m) => ({
        role: m.role,
        content: m.content,
        agentId: m.agentId,
        attachments: m.attachments?.map((a) => ({
          name: a.name,
          size: a.size,
          content: a.content,
        })),
      })),
  };

  const response = await fetch("/api/chat", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    signal: callbacks.signal,
  });

  if (!response.ok) {
    let errText = `Gagal menghubungi server Gemini (HTTP ${response.status}).`;
    try {
      const json = (await response.json()) as { error?: string };
      if (json?.error) errText = json.error;
    } catch {
      // Ignore parse error and use default message
    }
    throw new Error(errText);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("Browser tidak mendukung pembacaan streaming respons.");
  }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith("data:")) continue;
      const dataStr = line.slice(5).trim();
      if (!dataStr || dataStr === "[DONE]") continue;

      try {
        const parsed = JSON.parse(dataStr) as { text?: string; error?: string };
        if (parsed.error) {
          throw new Error(parsed.error);
        }
        if (parsed.text) {
          callbacks.onChunk(parsed.text);
        }
      } catch (err) {
        if (err instanceof Error && err.message && !(err instanceof SyntaxError)) {
          throw err;
        }
      }
    }
  }
}

async function streamFromLocalOpenAI(
  settings: LabSettings,
  systemInstruction: string,
  messages: ChatMessage[],
  callbacks: StreamCallbacks
): Promise<void> {
  const baseUrl = normalizeLocalUrl(settings.localBaseUrl);
  if (!baseUrl) {
    throw new Error("URL Endpoint Lokal belum diisi. Contoh: http://localhost:8080/v1");
  }

  const endpoint = `${baseUrl}/chat/completions`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (settings.localApiKey.trim()) {
    headers["Authorization"] = `Bearer ${settings.localApiKey.trim()}`;
  }

  const openAiMessages = [
    { role: "system", content: systemInstruction },
    ...messages
      .filter((m) => !m.isError)
      .slice(-20)
      .map((m) => ({
        role: m.role,
        content: formatMessageWithAttachments(m),
      })),
  ];

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: settings.localModel.trim() || "default",
        messages: openAiMessages,
        stream: true,
      }),
      signal: callbacks.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new Error(
      `Tidak dapat terhubung ke Endpoint Lokal (${endpoint}). Pastikan llama.cpp / Ollama berjalan di komputer Anda dengan CORS diizinkan.`
    );
  }

  if (!response.ok) {
    throw new Error(
      `Endpoint Lokal mengembalikan HTTP ${response.status}. Periksa URL dan nama model di Pengaturan.`
    );
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("Browser tidak mendukung streaming dari Endpoint Lokal.");
  }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith("data:")) continue;
      const dataStr = line.slice(5).trim();
      if (!dataStr || dataStr === "[DONE]") continue;

      try {
        const parsed = JSON.parse(dataStr) as {
          choices?: Array<{ delta?: { content?: string }; message?: { content?: string } }>;
        };
        const chunk =
          parsed.choices?.[0]?.delta?.content ??
          parsed.choices?.[0]?.message?.content ??
          "";
        if (chunk) {
          callbacks.onChunk(chunk);
        }
      } catch {
        // Ignore partial non-JSON SSE chunks
      }
    }
  }
}

export async function sendChatStream(
  settings: LabSettings,
  systemInstruction: string,
  messages: ChatMessage[],
  callbacks: StreamCallbacks
): Promise<void> {
  if (settings.providerMode === "local_openai") {
    await streamFromLocalOpenAI(settings, systemInstruction, messages, callbacks);
    return;
  }

  if (settings.providerMode === "custom_gemini" && !settings.customGeminiKey.trim()) {
    throw new Error(
      "Mode Custom Gemini Key aktif, tetapi API Key masih kosong. Masukkan key Anda di Pengaturan atau beralih ke Gemini Server."
    );
  }

  await streamFromGeminiProxy(settings, systemInstruction, messages, callbacks);
}

export async function testLocalEndpoint(baseUrlRaw: string, apiKey?: string): Promise<{
  ok: boolean;
  models: string[];
  message: string;
}> {
  const baseUrl = normalizeLocalUrl(baseUrlRaw);
  if (!baseUrl) {
    return { ok: false, models: [], message: "URL endpoint kosong." };
  }

  const headers: Record<string, string> = {};
  if (apiKey?.trim()) {
    headers["Authorization"] = `Bearer ${apiKey.trim()}`;
  }

  try {
    const res = await fetch(`${baseUrl}/models`, {
      method: "GET",
      headers,
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return {
        ok: false,
        models: [],
        message: `Server merespons HTTP ${res.status}.`,
      };
    }

    const data = (await res.json()) as { data?: Array<{ id?: string }> };
    const models = Array.isArray(data.data)
      ? data.data.map((m) => m.id).filter((id): id is string => Boolean(id))
      : [];

    return {
      ok: true,
      models,
      message:
        models.length > 0
          ? `Terhubung. Ditemukan ${models.length} model lokal.`
          : "Terhubung ke endpoint lokal.",
    };
  } catch {
    return {
      ok: false,
      models: [],
      message:
        "Gagal menghubungi endpoint lokal. Pastikan server llama.cpp / Ollama aktif di localhost dan mengizinkan CORS.",
    };
  }
}

export async function checkServerHealth(): Promise<{
  ok: boolean;
  hasServerKey: boolean;
  defaultModel: string;
}> {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) return { ok: false, hasServerKey: false, defaultModel: "gemini-helium" };
    return (await res.json()) as {
      ok: boolean;
      hasServerKey: boolean;
      defaultModel: string;
    };
  } catch {
    return { ok: false, hasServerKey: false, defaultModel: "gemini-helium" };
  }
}
