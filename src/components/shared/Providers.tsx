"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { setTheme } from "@/store/uiSlice";
import { ToastHost } from "./ToastHost";

function ThemeBoot() {
  useEffect(() => {
    const stored = window.localStorage.getItem("products-in-pocket-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored === "dark" || (!stored && prefersDark) ? "dark" : "light";
    store.dispatch(setTheme(theme));
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, []);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeBoot />
      {children}
      <ToastHost />
    </Provider>
  );
}
