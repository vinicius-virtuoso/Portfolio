import Link from "next/link";
import { useEffect, useState } from "react";
import type { FixedId } from "@/lib/windows";
import styles from "./Menubar.module.css";

const ITEMS: { id: FixedId; label: string }[] = [
  { id: "readme", label: "README" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
];

function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    const first = setTimeout(tick, 0); // client only: avoids a hydration mismatch
    const id = setInterval(tick, 30_000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  return <span className={styles.clock}>{now}</span>;
}

export function Menubar({ onOpen }: { onOpen?: (id: FixedId) => void }) {
  return (
    <header className={styles.bar}>
      <Link href="/" className={styles.brand}>● vinicius.os</Link>
      <nav className={styles.items} aria-label="Principal">
        {ITEMS.map(({ id, label }) =>
          onOpen ? (
            <button key={id} onClick={() => onOpen(id)}>{label}</button>
          ) : (
            <Link key={id} href={id === "readme" ? "/" : `/?abrir=${id}`}>{label}</Link>
          )
        )}
      </nav>
      <span className={styles.right}>
        <span className={styles.status}><i aria-hidden="true" />buscando vaga</span>
        <Clock />
      </span>
    </header>
  );
}
