import Link from "next/link";
import { summarize, type ProjectSummary } from "@/lib/content";
import styles from "./Readme.module.css";

interface Props {
  projects: ProjectSummary[];
  onOpenProject?: (slug: string) => void;
}

export function ProjectTable({ projects, onOpenProject }: Props) {
  return (
    <table className={styles.table}>
      <caption className={styles.srOnly}>Projetos</caption>
      <tbody>
        {projects.map((p) => (
          <tr key={p.id}>
            <th scope="row">
              {onOpenProject ? (
                <button className={styles.rowLink} onClick={() => onOpenProject(p.slug)}>{p.title}</button>
              ) : (
                <Link className={styles.rowLink} href={`/projects/${p.slug}`}>{p.title}</Link>
              )}
            </th>
            <td className={styles.t}>{summarize(p.description)}</td>
            <td className={`${styles.t} ${styles.stack}`}>{p.modelSkills.slice(0, 2).map((s) => s.title).join(" · ")}</td>
            <td className={styles.go} aria-hidden="true">abrir <span>→</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
