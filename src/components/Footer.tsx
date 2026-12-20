export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 font-mono text-xs text-muted md:px-8">
        <span>© {new Date().getFullYear()} Vinicius Virtuoso</span>
        <span>Next.js · Tailwind · feito à mão</span>
      </div>
    </footer>
  );
}
