import type { GetStaticProps } from "next";
import { getHome, type Personal, type ProjectSummary } from "@/lib/content";
import { Readme } from "@/components/Readme/Readme";

// temporary: replaced by the desktop in Task 6
export default function Home({ personal, featured }: { personal: Personal; featured: ProjectSummary[] }) {
  return <Readme personal={personal} projects={featured} />;
}

export const getStaticProps: GetStaticProps = async () => {
  const { personal, featured } = await getHome();
  return { props: { personal, featured }, revalidate: 86400 };
};
