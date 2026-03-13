"use client";

import { HeroUIProvider, ToastProvider } from "@heroui/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <ToastProvider
        placement="top-right"
        maxVisibleToasts={5}
        toastOffset={80}
        regionProps={{ className: "z-[9999]" }}
      />
      {children}
    </HeroUIProvider>
  );
}
