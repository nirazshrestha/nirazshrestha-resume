"use client";
import { useState } from "react";
import { Copy } from "lucide-react";
export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  return (
    <button
      className="inline-flex gap-2 items-center min-h-11"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setMessage("Copied!");
        } catch {
          setMessage("Select the address to copy manually");
        }
      }}
    >
      <Copy size={17} />
      <span aria-live="polite">{message || "Copy email"}</span>
    </button>
  );
}
