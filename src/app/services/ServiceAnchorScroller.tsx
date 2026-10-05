"use client";

import { useEffect } from "react";

export function ServiceAnchorScroller() {
  useEffect(() => {
    let timeoutId: number;

    function scheduleScroll() {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        const id = window.location.hash.slice(1);
        if (!id.startsWith("service-")) return;

        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 500);
    }

    scheduleScroll();
    window.addEventListener("hashchange", scheduleScroll);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("hashchange", scheduleScroll);
    };
  }, []);

  return null;
}