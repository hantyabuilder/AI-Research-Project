import type { Locale } from "../utils/i18n";

interface LanguageToggleProps {
  locale: Locale;
  onChange: (next: Locale) => void;
}

export function LanguageToggle({ locale, onChange }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex h-9 shrink-0 items-center rounded-lg border border-white/[0.09] bg-[#0B0D11] p-0.5"
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={locale === "en"}
        className={`h-full rounded-md px-2.5 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 ${
          locale === "en"
            ? "bg-white/[0.12] text-slate-50"
            : "text-slate-400 hover:text-slate-200"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("id")}
        aria-pressed={locale === "id"}
        className={`h-full rounded-md px-2.5 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 ${
          locale === "id"
            ? "bg-white/[0.12] text-slate-50"
            : "text-slate-400 hover:text-slate-200"
        }`}
      >
        ID
      </button>
    </div>
  );
}
