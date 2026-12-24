"use client";

import { useEffect } from "react";
import "../../styles/intake.css";

export function IntakeChrome({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-intake-app", "true");
    document.body.setAttribute("data-intake-app", "true");
    return () => {
      document.documentElement.removeAttribute("data-intake-app");
      document.body.removeAttribute("data-intake-app");
    };
  }, []);

  return <div className="intake-root">{children}</div>;
}