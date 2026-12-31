"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Sidebar.module.css";

// Keep the map below the navigation even if the bio wraps or the fonts change.
export function Sidebar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sidebar = ref.current;
    const page = sidebar?.parentElement;
    if (!sidebar || !page) return;
    const observer = new ResizeObserver(() => {
      page.style.setProperty("--header-height", `${sidebar.offsetHeight}px`);
    });
    observer.observe(sidebar);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={ref} className={styles.sidebar}>
      {children}
    </header>
  );
}
