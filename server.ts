import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_MODELS = new Set([
  "gemini-helium",
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
]);
const DEFAULT_MODEL = "gemini-helium";

interface IncomingAttachment {
  name: string;
  size: number;
  content: string;
}

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
  agentId?: string;
  attachments?: IncomingAttachment[];
}

interface ChatRequestBody {
  model?: string;
  systemInstruction?: string;
  messages?: IncomingMessage[];
}

function buildInputText(messages: IncomingMessage[]): string {
  // Format multi-turn conversation cleanly and deterministically for stateless replay
  const parts: string[] = [];
  const trimmed = messages.slice(-24);

  for (let i = 0; i < trimmed.length; i++) {
    const msg = trimmed[i];
    const roleLabel =
      msg.role === "user"
        ? "Peneliti (Pengguna)"
        : msg.agentId
          ? `Asisten (${msg.agentId})`
          : "Tim Agen Riset";

    let block = `### ${roleLabel}\n${msg.content}`;

    if (msg.attachments && msg.attachments.length > 0) {
      const filesBlock = msg.attachments
        .map((file) => {
          const safeName = file.name.slice(0, 120);
          const safeContent = file.content.slice(0, 24000);
          return `\n<lampiran nama="${safeName}">\n${safeContent}\n</lampiran>`;
        })
        .join("\n");
      block += filesBlock;
    }

    parts.push(block);
  }

  return parts.join("\n\n---\n\n");
}

function extractErrorMessage(err: unknown): { status: number; message: string } {
  if (err && typeof err === "object") {
    const record = err as Record<string, unknown>;
    const rawMessage =
      typeof record.message === "string"
        ? record.message
        : "Terjadi kesalahan saat menghubungi layanan Gemini API.";
    const statusCandidate =
      typeof record.status === "number"
        ? record.status
        : typeof record.code === "number"
          ? record.code
          : 500;

    if (
      statusCandidate === 400 ||
      rawMessage.includes("API_KEY_INVALID") ||
      rawMessage.includes("INVALID_ARGUMENT")
    ) {
      return {
        status: 400,
        message:
          "Permintaan atau API key Gemini tidak valid. Periksa API key Anda di Pengaturan atau panel Settings > Secrets.",
      };
    }
    if (statusCandidate === 403 || rawMessage.includes("PERMISSION_DENIED")) {
      return {
        status: 403,
        message:
          "Akses Gemini API ditolak. Periksa validitas API key Anda di Pengaturan atau panel Settings > Secrets.",
      };
    }
    if (statusCandidate === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
      return {
        status: 429,
        message:
          "Kuota Gemini API sedang penuh atau mencapai batas laju. Tunggu sebentar atau gunakan kunci API sendiri di Pengaturan.",
      };
    }
    if (statusCandidate === 404 || rawMessage.includes("NOT_FOUND")) {
      return {
        status: 404,
        message: `Model Gemini tidak ditemukan. ${rawMessage}`,
      };
    }

    return {
      status: statusCandidate >= 400 && statusCandidate < 600 ? statusCandidate : 500,
      message: rawMessage,
    };
  }
  return {
    status: 500,
    message: "Terjadi kesalahan internal saat memproses permintaan.",
  };
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "4mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      ok: true,
      hasServerKey: Boolean(process.env.GEMINI_API_KEY?.trim()),
      defaultModel: DEFAULT_MODEL,
    });
  });

  app.post("/api/chat", async (req: Request, res: Response) => {
    const headerKey = req.header("x-gemini-api-key")?.trim();
    const apiKey = headerKey || process.env.GEMINI_API_KEY?.trim() || "";

    if (!apiKey) {
      res.status(401).json({
        error:
          "Gemini API key belum tersedia. Tambahkan melalui Settings > Secrets atau masukkan kunci API Anda sendiri di ikon Pengaturan.",
      });
      return;
    }

    const body = (req.body ?? {}) as ChatRequestBody;
    const requestedModel =
      typeof body.model === "string" && ALLOWED_MODELS.has(body.model.trim())
        ? body.model.trim()
        : DEFAULT_MODEL;
    const systemInstruction =
      typeof body.systemInstruction === "string"
        ? body.systemInstruction.slice(0, 12000)
        : "Anda adalah tim peneliti sistem AI.";
    const messages = Array.isArray(body.messages)
      ? body.messages.filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string" &&
            m.content.trim().length > 0
        )
      : [];

    if (messages.length === 0) {
      res.status(400).json({ error: "Pesan tidak boleh kosong." });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const inputText = buildInputText(messages);

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders?.();
    res.write(": connected\n\n");

    let clientClosed = false;
    req.on("close", () => {
      clientClosed = true;
    });

    const heartbeat = setInterval(() => {
      if (!clientClosed && !res.writableEnded) {
        res.write(": ping\n\n");
      }
    }, 10000);

    const sendEvent = (payload: Record<string, unknown>) => {
      if (!clientClosed && !res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const stream = await ai.interactions.create({
        model: requestedModel,
        input: inputText,
        system_instruction: systemInstruction,
        stream: true,
        store: false,
      });

      for await (const event of stream) {
        if (clientClosed || res.writableEnded) break;
        if (
          event.event_type === "step.delta" &&
          event.delta.type === "text" &&
          event.delta.text
        ) {
          sendEvent({ text: event.delta.text });
        }
      }

      if (!clientClosed && !res.writableEnded) {
        res.write("data: [DONE]\n\n");
        res.end();
      }
    } catch (err) {
      const parsed = extractErrorMessage(err);
      if (!clientClosed && !res.writableEnded) {
        sendEvent({ error: parsed.message, status: parsed.status });
        res.write("data: [DONE]\n\n");
        res.end();
      }
    } finally {
      clearInterval(heartbeat);
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "mpa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { extensions: ["html"] }));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    } else {
      app.get("*", (_req: Request, res: Response) => {
        res.status(503).send("Build belum ditemukan. Jalankan npm run build terlebih dahulu.");
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Group 1 Research Lab server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
