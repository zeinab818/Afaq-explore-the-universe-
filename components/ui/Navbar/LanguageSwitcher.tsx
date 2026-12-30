"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/context";

export default function LanguageSwitcher({
  onLocaleSelect,
}: {
  onLocaleSelect?: () => void;
}) {
  const { locale, setLocale, dict, isRtl } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (nextLocale: Locale) => {
    setOpen(false);
    setLocale(nextLocale);
    onLocaleSelect?.();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={dict.nav.languageSwitcherLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        title={dict.nav.languageSwitcherLabel}
        className="
          flex
          h-10
          items-center
          gap-2
          rounded-full
          border
          border-primary-light/30
          bg-primary/10
          px-3
          text-xs
          font-medium
          text-primary-light
          shadow-[0_0_15px_var(--glow-purple)]
          transition-all
          duration-300
          hover:border-primary-light/55
          hover:bg-primary/20
          hover:text-foreground
          hover:shadow-[0_0_22px_var(--glow-purple)]
        "
      >
        <Globe size={17} className="shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{LOCALE_META[locale].nativeName}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={dict.nav.selectLanguage}
          className={`
            absolute
            top-12
            z-[200]
            min-w-44
            overflow-hidden
            rounded-2xl
            border
            border-white/12
            bg-[#0b0e1a]/95
            p-1.5
            shadow-[0_16px_45px_rgba(0,0,0,0.65)]
            backdrop-blur-2xl
            ${isRtl ? "left-0" : "right-0"}
          `}
        >
          <p className="px-3 py-1.5 text-[11px] font-medium text-foreground-muted">
            {dict.nav.selectLanguage}
          </p>

          <div className="mt-0.5 flex flex-col gap-0.5">
            {SUPPORTED_LOCALES.map((code) => {
              const meta = LOCALE_META[code];
              const active = code === locale;

              return (
                <button
                  key={code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => handleSelect(code)}
                  className={`
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-3
                    rounded-xl
                    px-3
                    py-2.5
                    text-start
                    text-sm
                    transition-colors
                    ${
                      active
                        ? "bg-primary/20 text-primary-light"
                        : "text-foreground-secondary hover:bg-white/6 hover:text-foreground"
                    }
                  `}
                >
                  <span className="font-medium">{meta.nativeName}</span>
                  {active && <Check size={15} className="shrink-0 text-primary-light" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
