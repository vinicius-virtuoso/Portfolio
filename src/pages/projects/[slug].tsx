import type { GetStaticPaths, GetStaticProps } from "next";
import { getProject, getProjectSlugs, type Project } from "@/lib/content";

export default function ProjectPage({ project }: { project: Project }) {
  return <h1>{project.title}</h1>;
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: (await getProjectSlugs()).map((slug) => ({ params: { slug } })),
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<{ project: Project }, { slug: string }> = async ({ params }) => {
  const project = await getProject(params!.slug);
  if (!project) return { notFound: true };
  return { props: { project }, revalidate: 86400 };
};
