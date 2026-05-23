"use client";

import { ReactNode } from "react";
import { CookiesProvider } from "react-cookie";

export default function ReactCookiesProvider({
  children,
}: {
  children: ReactNode;
}) {
  return <CookiesProvider>{children}</CookiesProvider>;
}
