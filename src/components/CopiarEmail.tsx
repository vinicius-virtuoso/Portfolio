"use client";

import { useState } from "react";

export default function CopiarEmail({ email }: { email: string }) {
  const [copiado, setCopiado] = useState(false);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
  return (
    <>
      <button type="button" onClick={copiar} className="rounded border border-line px-5 py-3 font-mono text-sm transition-colors hover:border-accent hover:text-accent">
        copiar e-mail
      </button>
      <span role="status" className="self-center font-mono text-xs text-accent">{copiado ? "copiado" : ""}</span>
    </>
  );
}
