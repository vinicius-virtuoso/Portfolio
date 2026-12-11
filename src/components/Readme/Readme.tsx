import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { emailFromMailto, type Personal, type ProjectSummary } from "@/lib/content";
import type { FixedId } from "@/lib/windows";
import { Typed } from "@/components/Typed/Typed";
import { ProjectTable } from "./ProjectTable";
import btn from "@/components/Button/Button.module.css";
import styles from "./Readme.module.css";

export const CV_URL = "/cv/curriculo-vinicius-virtuoso.pdf";

interface Props {
  personal: Personal;
  projects: ProjectSummary[];
  onOpen?: (id: FixedId) => void;
  onOpenProject?: (slug: string) => void;
}

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  if (!email) return null;
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); } catch { /* clipboard blocked: label still confirms intent */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button className={styles.cmd} onClick={copy}>
      <b>$</b> npx contratar vinicius-virtuoso
      <kbd aria-live="polite">{copied ? "copiado ✓" : "copiar e-mail"}</kbd>
    </button>
  );
}

export function Readme({ personal, projects, onOpen, onOpenProject }: Props) {
  const { socials } = personal;
  const email = emailFromMailto(socials.email);
  // desktop opens windows; mobile scrolls to the sections rendered below
  const file = (id: FixedId, label: string, href: string) =>
    onOpen ? (
      <button className={styles.file} onClick={() => onOpen(id)}>{label}</button>
    ) : (
      <a className={styles.file} href={href}>{label}</a>
    );

  return (
    <div className={styles.readme}>
      <nav className={styles.aside} aria-label="Arquivos">
        <div className={styles.grp}>
          <h2 className={styles.grpTitle}>vinicius-virtuoso</h2>
          <span className={`${styles.file} ${styles.act}`} aria-current="page">📄 README.md</span>
          {onOpen ? file("projetos", "📁 projetos/", "/projects") : <Link className={styles.file} href="/projects">📁 projetos/</Link>}
          {file("sobre", "📄 sobre.md", "#sobre")}
          {onOpen ? file("cv", "📄 curriculo.pdf", CV_URL) : <a className={styles.file} href={CV_URL} download>📄 curriculo.pdf</a>}
          {!onOpen && <a className={styles.file} href="#contato">✉ contato</a>}
        </div>
        <div className={`${styles.grp} ${styles.links}`}>
          <h2 className={styles.grpTitle}>links</h2>
          <a className={styles.file} href={socials.github} target="_blank" rel="noopener">↗ github</a>
          <a className={styles.file} href={socials.linkedIn} target="_blank" rel="noopener">↗ linkedin</a>
          {onOpen ? file("contato", "✉ e-mail", "#contato") : null}
        </div>
      </nav>

      <div className={styles.main}>
        <div className={styles.crumb}>vinicius-virtuoso / README.md</div>
        <h1 className={styles.name}>
          <Image src={personal.personalImage.url} alt="" width={58} height={58} priority />
          {personal.title}
        </h1>
        <Typed text={personal.subtitle} />
        <ul className={styles.badges} aria-label="Resumo">
          <li><i>local</i><b>Florianópolis</b></li>
          <li><i>status</i><b>buscando vaga</b></li>
          <li><i>desde</i><b>2021</b></li>
          <li><i>stack</i><b>React · Next · TS</b></li>
        </ul>
        <div className={styles.actions}>
          <a className={`${btn.btn} ${btn.primary}`} href={CV_URL} download>baixar currículo</a>
          <a className={btn.btn} href={socials.github} target="_blank" rel="noopener">github</a>
          <a className={btn.btn} href={socials.linkedIn} target="_blank" rel="noopener">linkedin</a>
        </div>

        <h2 className={styles.h2} id={onOpen ? undefined : "projetos"}>Projetos</h2>
        <ProjectTable projects={projects} onOpenProject={onOpenProject} />
        <CopyEmail email={email} />

        {!onOpen && (
          <div className={styles.mobileOnly}>
            <h2 className={styles.h2} id="sobre">Sobre</h2>
            <p className={styles.text}>{personal.description}</p>
            <h2 className={styles.h2} id="contato">Contato</h2>
            <p className={styles.text}>
              {email && <>✉ <a className="ul" href={`mailto:${email}`}>{email}</a><br /></>}
              ↗ <a className="ul" href={socials.linkedIn} target="_blank" rel="noopener">LinkedIn</a><br />
              ↗ <a className="ul" href={socials.github} target="_blank" rel="noopener">GitHub</a>
            </p>
            <h2 className={styles.h2} id="cv">Currículo</h2>
            <a className={`${btn.btn} ${btn.primary}`} href={CV_URL} download>baixar PDF</a>
          </div>
        )}
      </div>
    </div>
  );
}
