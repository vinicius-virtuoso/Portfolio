import type { GetStaticPaths, GetStaticProps } from "next";
import { getProject, getProjectSlugs, summarize, type Project } from "@/lib/content";
import { Page } from "@/components/Page/Page";
import { ProjectReadme } from "@/components/ProjectReadme/ProjectReadme";
import { Seo } from "@/components/Seo/Seo";

export default function ProjectPage({ project }: { project: Project }) {
  return (
    <>
      <Seo title={project.title} description={summarize(project.description, 155)} path={`/projects/${project.slug}`} image={project.projectImage?.url} />
      <Page title={`projetos/${project.slug}/README.md`} back={{ href: "/projects", label: "← todos os projetos" }}>
        <ProjectReadme project={project} />
      </Page>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: (await getProjectSlugs()).map((slug) => ({ params: { slug } })),
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<{ project: Project }, { slug: string }> = async ({ params }) => {
  const project = await getProject(params!.slug);
  if (!project) return { notFound: true, revalidate: 60 };
  return { props: { project }, revalidate: 86400 };
};
