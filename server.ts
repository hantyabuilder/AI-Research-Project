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
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-helium",
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
]);
const DEFAULT_MODEL = "gemini-helium";

type Locale = "en" | "id";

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
  locale?: Locale;
  model?: string;
  systemInstruction?: string;
  messages?: IncomingMessage[];
}

function buildInputText(messages: IncomingMessage[], locale: Locale): string {
  const parts: string[] = [];
  const trimmed = messages.slice(-24);

  for (let i = 0; i < trimmed.length; i++) {
    const msg = trimmed[i];
    const roleLabel =
      msg.role === "user"
        ? locale === "id"
          ? "Peneliti (Pengguna)"
          : "Researcher (User)"
        : msg.agentId
          ? locale === "id"
            ? `Asisten (${msg.agentId})`
            : `Assistant (${msg.agentId})`
          : locale === "id"
            ? "Tim Agen Riset"
            : "Research Agent Team";

    let block = `### ${roleLabel}\n${msg.content}`;

    if (msg.attachments && msg.attachments.length > 0) {
      const filesBlock = msg.attachments
        .map((file) => {
          const safeName = file.name.slice(0, 120);
          const safeContent = file.content.slice(0, 32000);
          return `\n<attachment name="${safeName}">\n${safeContent}\n</attachment>`;
        })
        .join("\n");
      block += filesBlock;
    }

    parts.push(block);
  }

  return parts.join("\n\n---\n\n");
}

function extractErrorMessage(
  err: unknown,
  locale: Locale
): { status: number; message: string } {
  if (err && typeof err === "object") {
    const record = err as Record<string, unknown>;
    const rawMessage =
      typeof record.message === "string"
        ? record.message
        : locale === "id"
          ? "Terjadi kesalahan saat menghubungi layanan Gemini API."
          : "An error occurred while contacting the Gemini API.";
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
          locale === "id"
            ? "Permintaan atau API key Gemini tidak valid. Periksa API key Anda di Pengaturan atau panel Settings > Secrets."
            : "Invalid request or Gemini API key. Check your key in Settings or the Settings > Secrets panel.",
      };
    }
    if (statusCandidate === 403 || rawMessage.includes("PERMISSION_DENIED")) {
      return {
        status: 403,
        message:
          locale === "id"
            ? "Akses Gemini API ditolak. Periksa validitas API key Anda di Pengaturan atau panel Settings > Secrets."
            : "Gemini API access was denied. Check your API key in Settings or the Settings > Secrets panel.",
      };
    }
    if (statusCandidate === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
      return {
        status: 429,
        message:
          locale === "id"
            ? "Kuota Gemini API sedang penuh atau mencapai batas laju. Tunggu sebentar atau gunakan kunci API sendiri di Pengaturan."
            : "Gemini API quota or rate limit exceeded. Wait briefly or configure your own API key in Settings.",
      };
    }
    if (statusCandidate === 404 || rawMessage.includes("NOT_FOUND")) {
      return {
        status: 404,
        message:
          locale === "id"
            ? `Model Gemini tidak ditemukan. ${rawMessage}`
            : `Gemini model not found. ${rawMessage}`,
      };
    }

    return {
      status: statusCandidate >= 400 && statusCandidate < 600 ? statusCandidate : 500,
      message: rawMessage,
    };
  }
  return {
    status: 500,
    message:
      locale === "id"
        ? "Terjadi kesalahan internal saat memproses permintaan."
        : "An internal error occurred while processing the request.",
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
    const body = (req.body ?? {}) as ChatRequestBody;
    const locale: Locale = body.locale === "id" ? "id" : "en";
    const headerKey = req.header("x-gemini-api-key")?.trim();
    const apiKey = headerKey || process.env.GEMINI_API_KEY?.trim() || "";

    if (!apiKey) {
      res.status(401).json({
        error:
          locale === "id"
            ? "Gemini API key belum tersedia. Tambahkan melalui Settings > Secrets atau masukkan kunci API Anda sendiri di ikon Pengaturan."
            : "Gemini API key is not configured. Add one in Settings > Secrets or enter your own key in Settings.",
      });
      return;
    }

    const requestedModel =
      typeof body.model === "string" && ALLOWED_MODELS.has(body.model.trim())
        ? body.model.trim()
        : DEFAULT_MODEL;
    const systemInstruction =
      typeof body.systemInstruction === "string"
        ? body.systemInstruction.slice(0, 24000)
        : locale === "id"
          ? "Anda adalah tim peneliti sistem AI."
          : "You are an AI systems research team.";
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
      res.status(400).json({
        error: locale === "id" ? "Pesan tidak boleh kosong." : "Message cannot be empty.",
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const inputText = buildInputText(messages, locale);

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
      const parsed = extractErrorMessage(err, locale);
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
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      plugins: [
        {
          name: "disable-vite-hmr-client-connect",
          apply: "serve",
          transform(code, id) {
            if (id.replace(/\\/g, "/").includes("/vite/dist/client/client.mjs")) {
              const target = "transport.connect(createHMRHandler(handleMessage));";
              if (code.includes(target)) {
                return {
                  code: code.replace(target, "/* HMR disabled: skip WebSocket connection */"),
                  map: null,
                };
              }
            }
            return null;
          },
        },
      ],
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
        res.status(503).send("Build not found. Run npm run build first.");
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OpenResearch Multi-Agent Lab server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
