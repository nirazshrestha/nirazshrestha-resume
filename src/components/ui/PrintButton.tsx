"use client";
import { Download } from "lucide-react";
export function PrintButton() {
  return (
    <button
      className="pill primary"
      title="Print / Save as PDF"
      onClick={() => window.print()}
    >
      <Download size={18} />
      Download Resume<span className="sr-only"> (Print / Save as PDF)</span>
    </button>
  );
}
