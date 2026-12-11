import * as fixtures from "./fixtures.ts";

export interface Skill { slug: string; title: string }
export interface Personal {
  title: string;
  subtitle: string;
  description: string;
  socials: { github: string; linkedIn: string; email: string };
  personalImage: { url: string };
}
export interface ProjectSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  projectImage: { url: string } | null;
  modelSkills: Skill[];
}
export interface Project extends ProjectSummary {
  githubUrl: string | null;
  projectPreview: string | null;
  obsProject: string | null;
}

export function summarize(description: string, max = 40): string {
  const first = description.split(". ")[0].trim().replace(/\.$/, "");
  if (first.length <= max) return first;
  const cut = first.slice(0, max + 1);
  const space = cut.lastIndexOf(" ");
  return (space > 0 ? cut.slice(0, space) : first.slice(0, max)) + "…";
}

export function emailFromMailto(value: string | null | undefined): string {
  return (value ?? "").trim().replace(/^mailto:/i, "");
}

const PROJECT_FIELDS = `
  id slug title description
  projectImage { url(transformation: { image: { resize: { width: 1200 } } }) }
  modelSkills { slug title }
  githubUrl projectPreview obsProject
`;

// shortcut: fixtures quando NEXT_PUBLIC_GRAPH_API_URL falta; remover se o .env sempre existir
const noApiUrl = () => !process.env.NEXT_PUBLIC_GRAPH_API_URL;

const MAX_TRIES = 5;

async function query<T>(gql: string, variables?: Record<string, unknown>): Promise<T> {
  let res: Response;
  // the build prerenders every project at once and Hygraph rate-limits (429): wait and retry
  for (let attempt = 1; ; attempt++) {
    res = await fetch(process.env.NEXT_PUBLIC_GRAPH_API_URL as string, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: gql, variables }),
    });
    if (res.status !== 429 || attempt === MAX_TRIES) break;
    const retryAfter = Number(res.headers.get("Retry-After"));
    const wait = Number.isFinite(retryAfter) && res.headers.has("Retry-After") ? retryAfter * 1000 : 500 * 2 ** attempt;
    await new Promise((r) => setTimeout(r, wait));
  }
  if (!res.ok) throw new Error(`Hygraph respondeu ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(`Hygraph: ${json.errors[0].message}`);
  return json.data as T;
}

const toSummary = ({ id, slug, title, description, projectImage, modelSkills }: Project): ProjectSummary =>
  ({ id, slug, title, description, projectImage, modelSkills });

export async function getAllProjects(): Promise<ProjectSummary[]> {
  return (await getAllDetails()).map(toSummary);
}

async function getAllDetails(): Promise<Project[]> {
  if (noApiUrl()) return fixtures.projects;
  const data = await query<{ modelProjects: Project[] }>(
    `query { modelProjects(stage: PUBLISHED, first: 999, orderBy: publishedAt_DESC) { ${PROJECT_FIELDS} } }`
  );
  return data.modelProjects;
}

export async function getHome(): Promise<{ personal: Personal; featured: ProjectSummary[]; projects: ProjectSummary[]; details: Project[] }> {
  if (noApiUrl()) {
    const details = fixtures.projects;
    return { personal: fixtures.personal, featured: details.slice(0, 4).map(toSummary), projects: details.map(toSummary), details };
  }
  const data = await query<{ modelPersonals: Personal[]; featured: Project[]; modelProjects: Project[] }>(`query {
    modelPersonals(first: 1, stage: PUBLISHED) {
      title subtitle description socials
      personalImage { url(transformation: { image: { resize: { width: 500 } } }) }
    }
    featured: modelProjects(stage: PUBLISHED, orderBy: publishedAt_DESC, first: 4, where: { emphasis: true }) { ${PROJECT_FIELDS} }
    modelProjects(stage: PUBLISHED, first: 999, orderBy: publishedAt_DESC) { ${PROJECT_FIELDS} }
  }`);
  return {
    personal: data.modelPersonals[0],
    featured: data.featured.map(toSummary),
    projects: data.modelProjects.map(toSummary),
    details: data.modelProjects,
  };
}

export async function getProject(slug: string): Promise<Project | null> {
  if (noApiUrl()) return fixtures.projects.find((p) => p.slug === slug) ?? null;
  const data = await query<{ modelProjects: Project[] }>(
    `query ($slug: String) { modelProjects(where: { slug: $slug }) { ${PROJECT_FIELDS} } }`,
    { slug }
  );
  return data.modelProjects[0] ?? null;
}

export async function getProjectSlugs(): Promise<string[]> {
  return (await getAllDetails()).map((p) => p.slug);
}
