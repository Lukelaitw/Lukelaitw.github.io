"use client";

import { useEffect, useState } from "react";
import type { Link } from "@/content/types";
import styles from "./SectionNav.module.css";

// Links to the page's sections, marking the one being read.
export function SectionNav({ links }: { links: Link[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.href.slice(1)));
    const update = () => {
      // Keep short sections active on tall screens, even when the next heading is visible.
      const cutoff = Math.min(window.innerHeight / 4, 160);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const section = atEnd
        ? sections.at(-1)
        : sections.findLast((el) => el && el.getBoundingClientRect().top <= cutoff);
      setCurrent(section?.id ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links]);

  return (
    <nav className={styles.nav} aria-label="Sections">
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} aria-current={current === link.href.slice(1) ? "location" : undefined}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
