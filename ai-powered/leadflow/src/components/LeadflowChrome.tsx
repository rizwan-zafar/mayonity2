"use client";

import { useEffect } from "react";
import "../../styles/leadflow.css";

export function LeadflowChrome({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.body.setAttribute("data-leadflow-app", "true");
    return () => {
      document.body.removeAttribute("data-leadflow-app");
    };
  }, []);

  return <div className="leadflow-root">{children}</div>;
}
