import Link from "next/link";
import { LINKS } from "@/lib/site";

const nav = [
  { href: "/projetos", label: "Projetos" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="-my-2 whitespace-nowrap py-2 font-mono text-sm md:text-base"><span className="font-semibold">Vinicius</span> Virtuoso</Link>
        <nav aria-label="Principal" className="flex items-center gap-4 font-mono text-xs md:gap-7 md:text-sm">
          {nav.map((n) => <Link key={n.href} href={n.href} className="-my-2 py-2 text-muted transition-colors hover:text-accent">{n.label}</Link>)}
          <a href={LINKS.github} className="hidden text-muted transition-colors hover:text-accent md:inline">GitHub</a>
          <a href={LINKS.linkedin} className="hidden text-muted transition-colors hover:text-accent md:inline">LinkedIn</a>
        </nav>
      </div>
    </header>
  );
}
