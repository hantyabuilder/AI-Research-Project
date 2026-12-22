import { useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { Check, Copy } from "lucide-react";

function extractTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractTextContent).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return extractTextContent(props?.children);
  }
  return "";
}

function CodeBlockWrapper({
  children,
  className,
  copyLabel,
  copiedLabel,
}: {
  children: ReactNode;
  className?: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const match = /language-([\w+-]+)/.exec(className || "");
  const language = match ? match[1] : "code";

  const handleCopy = async () => {
    const text = extractTextContent(children).replace(/\n$/, "");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#10141B]">
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#151A23] px-3.5 py-2 text-xs text-slate-400">
        <span className="font-mono text-[11px] text-slate-300">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}

export function MarkdownRenderer({
  content,
  copyLabel = "Copy code",
  copiedLabel = "Copied",
}: {
  content: string;
  copyLabel?: string;
  copiedLabel?: string;
}) {
  return (
    <div className="lab-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[
          [rehypeKatex, { throwOnError: false, strict: false }],
          [rehypeHighlight, { detect: true, ignoreMissing: true }],
        ]}
        components={{
          pre({ children }) {
            const child = Array.isArray(children) ? children[0] : children;
            const childClass =
              child && typeof child === "object" && "props" in child
                ? ((child as { props?: { className?: string } }).props?.className ?? "")
                : "";
            return (
              <CodeBlockWrapper
                className={childClass}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              >
                {children}
              </CodeBlockWrapper>
            );
          },
          table({ children }) {
            return (
              <div className="my-4 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#10141B]">
                <table>{children}</table>
              </div>
            );
          },
          a({ href, children }) {
            return (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
