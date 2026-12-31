"use client";

import { useEffect, useRef } from "react";
import styles from "./VisitorMap.module.css";

// Keep MapMyVisitors' jQuery and DOM changes separate from the React tree.
const mapDocument = `<!doctype html>
<html lang="en">
  <head>
    <meta name="color-scheme" content="light dark">
    <style>
      body { margin: 0; overflow: hidden; }
      .mapmyvisitors-map-container { padding: 6px 0; }
    </style>
  </head>
  <body>
    <script>
      const unavailable = () => parent.postMessage("visitor-map-unavailable", "*");
      window.addEventListener("error", (event) => {
        if (event.target instanceof HTMLScriptElement) unavailable();
      }, true);
      window.addEventListener("load", () => {
        const link = document.getElementById("mapmyvisitors-widget");
        if (!link) return unavailable();
        link.target = "_blank";
        link.rel = "noopener";
        link.setAttribute("aria-label", "View visitor statistics on MapMyVisitors");
      });
    </script>
    <script type="text/javascript" id="mapmyvisitors" src="https://mapmyvisitors.com/map.js?d=6H7yyAv3qg8JUbdQQ5XC0BpWYlKY8bZdQu9SAIxxO8o&amp;cl=ffffff&amp;w=a"></script>
  </body>
</html>`;

export function VisitorMap() {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;

    // Collapse the reserved space if the visitor blocks the widget or its dependencies.
    const onMessage = (event: MessageEvent) => {
      if (event.source === frame.contentWindow && event.data === "visitor-map-unavailable") {
        frame.hidden = true;
      }
    };
    window.addEventListener("message", onMessage);
    frame.hidden = false;
    if (!frame.srcdoc) frame.srcdoc = mapDocument;
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={ref}
      className={styles.map}
      title="World map of visitor locations by MapMyVisitors"
      width="280"
      hidden
      sandbox="allow-scripts allow-popups"
    />
  );
}
