import type { GetStaticProps } from "next";
import { getAllProjects, type ProjectSummary } from "@/lib/content";
import { Page, pageStyles } from "@/components/Page/Page";
import { ProjectTable } from "@/components/Readme/ProjectTable";
import { Seo } from "@/components/Seo/Seo";

export default function Projects({ projects }: { projects: ProjectSummary[] }) {
  return (
    <>
      <Seo title="Projetos" description="Todos os projetos de Vinicius Virtuoso, desenvolvedor front-end: React, Next.js, TypeScript e Node." path="/projects" />
      <Page title="projetos/" back={{ href: "/", label: "← README" }}>
        <div className={pageStyles.pad}>
          <h1 className={pageStyles.h1}>Projetos</h1>
          <ProjectTable projects={projects} />
        </div>
      </Page>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => ({ props: { projects: await getAllProjects() }, revalidate: 86400 });
