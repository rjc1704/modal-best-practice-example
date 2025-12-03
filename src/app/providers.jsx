"use client";

import { ModalProvider } from "@/providers/ModalProvider";

export function Providers({ children }) {
  return <ModalProvider>{children}</ModalProvider>;
}
