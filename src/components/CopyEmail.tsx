"use client";

import { useState } from "react";

type Labels = { idle: string; done: string; fail: string };

export function CopyEmail({ email, labels }: { email: string; labels: Labels }) {
  const [state, setState] = useState<keyof Labels>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("done");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button type="button" className="btn btn-light" onClick={copy} aria-live="polite">
      {labels[state]}
    </button>
  );
}
