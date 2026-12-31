"use client";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "./language-provider";
import { localizeTree } from "@/lib/i18n";
import { site } from "@/lib/site";
export function CopyEmail() {
  const language = useLanguage();
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 4000);
    return () => clearTimeout(timer);
  }, [status]);
  return localizeTree(
    <div className="email-copy">
      <button
        className="copy-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setStatus("Email copied");
          } catch {
            setStatus("Copy unavailable. Use the email link.");
          }
        }}
        aria-label="Copy email address"
      >
        {status === "Email copied" ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span role="status">{status}</span>
    </div>,
    language,
  );
}
