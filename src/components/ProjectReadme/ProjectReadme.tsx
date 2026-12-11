import Image from "next/image";
import type { Project } from "@/lib/content";
import btn from "@/components/Button/Button.module.css";
import styles from "./ProjectReadme.module.css";

export function NoImage({ className = "" }: { className?: string }) {
  return <div className={`${styles.noImage} ${className}`}>sem imagem</div>;
}

export function ProjectReadme({ project, headingId }: { project: Project; headingId?: string }) {
  const { title, description, projectImage, modelSkills, projectPreview, githubUrl, obsProject } = project;
  return (
    <article className={styles.proj}>
      {projectImage ? (
        <Image className={styles.hero} src={projectImage.url} alt={`Tela do projeto ${title}`} width={1200} height={600} sizes="(max-width: 899px) 100vw, 760px" />
      ) : (
        <NoImage className={styles.hero} />
      )}
      <div className={styles.body}>
        <h1 className={styles.title} id={headingId}>{title}</h1>
        <p className={styles.text}>{description}</p>

        {modelSkills.length > 0 && (
          <>
            <h2 className={styles.h3}>Stack</h2>
            <ul className={styles.tags}>{modelSkills.map((s) => <li key={s.slug}>{s.title}</li>)}</ul>
          </>
        )}

        {obsProject && (
          <>
            <h2 className={styles.h3}>Observações</h2>
            <p className={styles.text}>{obsProject}</p>
          </>
        )}

        <div className={styles.actions}>
          {projectPreview ? (
            <a className={`${btn.btn} ${btn.primary}`} href={projectPreview} target="_blank" rel="noopener">ver online ↗</a>
          ) : (
            <button className={btn.btn} disabled>site indisponível</button>
          )}
          {githubUrl && <a className={btn.btn} href={githubUrl} target="_blank" rel="noopener">código no GitHub</a>}
        </div>
      </div>
    </article>
  );
}
