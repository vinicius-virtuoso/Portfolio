import { AboutMe } from "@/components/AboutMe";
import { Head } from "@/components/Head";
import { Hero } from "@/components/Hero";
import { ListSkills } from "@/components/ListSkills";
import { SlideProjects } from "@/components/SlideProjects";
import { useNavigationLinks } from "@/context/ActiveContext";
import { client } from "@/services/client";
import { WarperSections } from "@/styles/global";
import { gql } from "@apollo/client";
import { GetStaticProps } from "next";
import { useEffect, useRef } from "react";

interface HomeProps {
  personal: PersonalType[];
  projects: ProjectsType[];
  skills: SkillType[];
}
interface PersonalType {
  title: string;
  subtitle: string;
  description: string;
  socials: {
    github: string;
    linkedIn: string;
    email: string;
  };
  personalImage: {
    url: string;
  };
}

interface ProjectsType {
  id: string;
  title: string;
  description: string;
  slug: string;
  projectImage: {
    url: string;
  };
}

interface SkillType {
  id: string;
  title: string;
  slug: string;
  description: string;
  imageSkill: {
    url: string;
  };
}

export default function Home({ personal, projects, skills }: HomeProps) {
  const { handleScrollActiveLink } = useNavigationLinks();
  const heroRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const aboutMeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const options = {
      threshold: 0.6,
    };
    const intersectionsSections = new IntersectionObserver(([entry]) => {
      handleScrollActiveLink("");
      handleScrollActiveLink(entry.target.id);
    }, options);

    if (
      heroRef.current &&
      projectsRef.current &&
      skillsRef.current &&
      aboutMeRef.current
    ) {
      intersectionsSections.observe(heroRef.current);
      intersectionsSections.observe(projectsRef.current);
      intersectionsSections.observe(skillsRef.current);
      intersectionsSections.observe(aboutMeRef.current);
    }

    return () => {
      intersectionsSections.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Head title="Inicio" />
      <WarperSections>
        <section id="hero" ref={heroRef}>
          <Hero personal={personal[0]} />
        </section>
        <section id="about" ref={aboutMeRef}>
          <AboutMe personal={personal[0]} />
        </section>
        <section id="projects" ref={projectsRef}>
          <SlideProjects projects={projects} />
        </section>
        <section id="skills" ref={skillsRef}>
          <ListSkills skills={skills} />
        </section>
      </WarperSections>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const { data } = await client.query<{
    modelPersonals: PersonalType[];
    modelProjects: ProjectsType[];
    modelSkills: SkillType[];
  }>({
    query: gql`
      query {
        modelPersonals(first: 1, stage: PUBLISHED) {
          personalImage {
            url(transformation: { image: { resize: { width: 500 } } })
          }
          socials
          title
          subtitle
          description
        }
        modelProjects(
          stage: PUBLISHED
          orderBy: publishedAt_DESC
          first: 4
          where: { emphasis: true }
        ) {
          id
          slug
          title
          description
          projectImage {
            url(transformation: { image: { resize: { width: 700 } } })
          }
        }
        modelSkills(where: { experiencieSkill: true }, first: 999) {
          id
          title
          imageSkill {
            url(transformation: { document: { output: { format: png } } })
          }
        }
      }
    `,
  });

  return {
    props: {
      personal: [...data.modelPersonals],
      projects: [...data.modelProjects],
      skills: [...data.modelSkills],
    },

    revalidate: 60 * 60 * 24,
  };
};
