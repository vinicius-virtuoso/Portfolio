import { Hero } from '@/components/Hero'
import { SlideProjects } from '@/components/SlideProjects'
import { client } from '@/services/client'
import { WarperSections } from '@/styles/global'
import { gql } from '@apollo/client'
import { GetStaticProps } from 'next'
import { useEffect, useRef } from 'react'
import { useNavigationLinks } from '@/context/ActiveContext'
import { ListSkills } from '@/components/ListSkills'
import { AboutMe } from '@/components/AboutMe'

interface HomeProps {
  personal: PersonalType[]
  projects: ProjectsType[]
  skills: SkillType[]
}
interface PersonalType {
  title: string
  subtitle: string
  description: string
  socials: {
    github: string
    linkedIn: string
    email: string
  }
  personalImage: {
    url: string
  }
}

interface ProjectsType {
  id: string
  title: string
  description: string
  slug: string
  projectImage: {
    url: string
  }
  techsOfProject: string[]
  githubUrl: string
  projectPreview: string | null
}

interface SkillType {
  id: string
  title: string
  slug: string
  description: string
  imageSkill: {
    url: string
  }
}

export default function Home({ personal, projects, skills }: HomeProps) {
  const { handleScrollActiveLink } = useNavigationLinks()
  const heroRef = useRef<HTMLElement>(null)
  const projectsRef = useRef<HTMLElement>(null)
  const skillsRef = useRef<HTMLElement>(null)
  const aboutMeRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const options = {
      threshold: 0.6,
    }
    const intersectionsSections = new IntersectionObserver(([entry]) => {
      handleScrollActiveLink('')
      handleScrollActiveLink(entry.target.id)
    }, options)

    if (
      heroRef.current &&
      projectsRef.current &&
      skillsRef.current &&
      aboutMeRef.current
    ) {
      intersectionsSections.observe(heroRef.current)
      intersectionsSections.observe(projectsRef.current)
      intersectionsSections.observe(skillsRef.current)
      intersectionsSections.observe(aboutMeRef.current)
    }

    return () => {
      intersectionsSections.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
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
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const { data } = await client.query<{
    modelPersonals: PersonalType[]
    modelProjects: ProjectsType[]
    modelSkills: SkillType[]
  }>({
    query: gql`
      query {
        modelPersonals(stage: PUBLISHED) {
          title
          subtitle
          socials
          description
          personalImage {
            url(transformation: { image: { resize: { width: 500 } } })
          }
        }
        modelSkills(stage: PUBLISHED, first: 2000) {
          id
          title
          slug
          description
          imageSkill {
            url(transformation: { document: { output: { format: png } } })
          }
        }
        modelProjects(stage: PUBLISHED, first: 4, where: { emphasis: true }) {
          id
          title
          description
          slug
          projectImage {
            url(transformation: { image: { resize: { width: 800 } } })
          }
          techsOfProject
          githubUrl
          projectPreview
        }
      }
    `,
  })

  return {
    props: {
      personal: [...data.modelPersonals],
      projects: [...data.modelProjects],
      skills: [...data.modelSkills],
    },

    revalidate: 60 * 60 * 36,
  }
}
