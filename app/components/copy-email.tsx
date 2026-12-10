"use client";

import { useEffect, useRef, useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa6";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setMessage(""), 2500);
    } catch {
      if (resetTimer.current) clearTimeout(resetTimer.current);
      setMessage("Select the email address to copy it");
    }
  }

  return (
    <div className="copy-email-row">
      <button className="copy-email-button" type="button" onClick={copy} aria-label="Copy email address">{message === "Copied" ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}</button>
      <span aria-live="polite" role="status" className={!message || message === "Copied" ? "sr-only" : undefined}>{message}</span>
    </div>
  );
}
