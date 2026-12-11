import type { GetStaticProps } from "next";
import { getAllProjects, type ProjectSummary } from "@/lib/content";

export default function Projects({ projects }: { projects: ProjectSummary[] }) {
  return <h1>{projects.length} projetos</h1>;
}

export const getStaticProps: GetStaticProps = async () => ({ props: { projects: await getAllProjects() }, revalidate: 86400 });
