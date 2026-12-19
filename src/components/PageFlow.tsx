"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function PageFlow({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const id = window.requestAnimationFrame(() => setReady(true));
    window.scrollTo(0, 0);
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return <div className={`page-flow${ready ? " is-ready" : ""}`}>{children}</div>;
}
