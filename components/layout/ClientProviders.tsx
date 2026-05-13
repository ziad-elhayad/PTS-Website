"use client";

import { LocaleProvider } from "@/contexts/LocaleContext";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { LoaderScreen } from "@/components/LoaderScreen";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <SmoothScrollProvider>
        <LoaderScreen />
        {children}
      </SmoothScrollProvider>
    </LocaleProvider>
  );
}
