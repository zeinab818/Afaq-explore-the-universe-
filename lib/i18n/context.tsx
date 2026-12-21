"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LOCALE_COOKIE_NAME,
  getDirection,
  isRtlLocale,
  type Locale,
} from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  dict: Dictionary;
  setLocale: (nextLocale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  useEffect(() => {
    const dir = getDirection(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;
      const dir = getDirection(nextLocale);
      document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = nextLocale;
      document.documentElement.dir = dir;
      setLocaleState(nextLocale);
      router.refresh();
    },
    [locale, router]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir: getDirection(locale),
        isRtl: isRtlLocale(locale),
        dict: getDictionary(locale),
        setLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
