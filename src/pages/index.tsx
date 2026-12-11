import type { GetStaticProps } from "next";
import { useEffect } from "react";
import { getHome, type Personal, type Project, type ProjectSummary } from "@/lib/content";
import { parseAbrir } from "@/lib/windows";
import { Desktop } from "@/components/Desktop/Desktop";
import { Menubar } from "@/components/Menubar/Menubar";
import { Readme } from "@/components/Readme/Readme";
import { Seo, HOME_DESCRIPTION } from "@/components/Seo/Seo";
import styles from "@/styles/Home.module.css";

interface Props { personal: Personal; featured: ProjectSummary[]; details: Project[] }

// mobile sections the ?abrir= values map to
const MOBILE_TARGET: Partial<Record<string, string>> = { projetos: "projetos", sobre: "sobre", contato: "contato", cv: "cv" };

export default function Home({ personal, featured, details }: Props) {
  useEffect(() => {
    if (!matchMedia("(max-width: 899px)").matches) return;
    const target = MOBILE_TARGET[parseAbrir(new URLSearchParams(location.search).get("abrir")) ?? ""];
    if (target) document.getElementById(target)?.scrollIntoView();
  }, []);

  return (
    <>
      <Seo title="Desenvolvedor front-end" description={HOME_DESCRIPTION} path="/" />
      {/* both layouts render; CSS picks one, so there is no hydration flash */}
      <div className={styles.desktop}><Desktop personal={personal} featured={featured} details={details} /></div>
      <div className={styles.mobile}>
        <Menubar />
        <Readme personal={personal} projects={featured} />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  const { personal, featured, details } = await getHome();
  return { props: { personal, featured, details }, revalidate: 86400 };
};
