"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const main = document.querySelector<HTMLElement>("main");
    if (main && main.scrollHeight > main.clientHeight) {
      main.scrollTop = 0;
      main.scrollLeft = 0;
    }
  }, [pathname]);

  return null;
}
