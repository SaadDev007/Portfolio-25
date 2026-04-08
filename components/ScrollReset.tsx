"use client";

import { useEffect } from "react";

export function ScrollReset() {
  useEffect(() => {
    // Prevent browser from restoring previous scroll position on refresh
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}