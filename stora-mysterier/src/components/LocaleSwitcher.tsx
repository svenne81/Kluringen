import { useLocale, type Locale } from "@/i18n";

export interface LocaleSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function LocaleSwitcher({ compact = false, className = "" }: LocaleSwitcherProps) {
  const [locale, setLocale] = useLocale();

  const handleSelect = (next: Locale) => {
    if (next !== locale) {
      setLocale(next);
    }
  };

  return (
    <div
      role="group"
      aria-label={locale === "en" ? "Language selector" : "Språkval"}
      className={`locale-switch inline-flex items-center rounded-full border border-white/15 bg-black/35 p-0.5 text-[11px] font-semibold tracking-[0.14em] uppercase backdrop-blur-sm ${className}`}
    >
      <button
        type="button"
        onClick={() => handleSelect("sv")}
        aria-pressed={locale === "sv"}
        className={`rounded-full transition ${compact ? "px-2 py-0.5" : "px-2.5 py-1"} ${
          locale === "sv"
            ? "bg-amber-400/90 text-stone-950 shadow-sm"
            : "text-stone-300 hover:text-white"
        }`}
      >
        SV
      </button>
      <button
        type="button"
        onClick={() => handleSelect("en")}
        aria-pressed={locale === "en"}
        className={`rounded-full transition ${compact ? "px-2 py-0.5" : "px-2.5 py-1"} ${
          locale === "en"
            ? "bg-amber-400/90 text-stone-950 shadow-sm"
            : "text-stone-300 hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}
