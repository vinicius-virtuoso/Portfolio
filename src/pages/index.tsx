import { Hero } from '@/components/Hero'
import { motion } from 'framer-motion'
import { Separator } from '@/components/Separator'
import { SlideProjects } from '@/components/SlideProjects'
import { client } from '@/services/client'
import { WarperSections } from '@/styles/global'
import { gql } from '@apollo/client'
import { GetStaticProps } from 'next'
import { useEffect, useRef } from 'react'
import { useNavigationLinks } from '@/context/ActiveContext'

interface HomeProps {
  projects: ProjectsType[]
  skills: SkillType[]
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

export default function Home({ projects, skills }: HomeProps) {
  const { handleScrollActiveLink } = useNavigationLinks()
  const heroRef = useRef<HTMLElement>(null)
  const projectsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const options = {
      threshold: 0.6,
    }
    const intersectionsSections = new IntersectionObserver(([entry]) => {
      handleScrollActiveLink(entry.target.id)
    }, options)

    if (heroRef.current && projectsRef.current) {
      intersectionsSections.observe(heroRef.current)
      intersectionsSections.observe(projectsRef.current)
    }

    return () => {
      intersectionsSections.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <WarperSections>
      <section id="hero" ref={heroRef}>
        <Hero />
        <Separator />
      </section>
      <section id="projects" ref={projectsRef}>
        <SlideProjects projects={projects} />
      </section>
    </WarperSections>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const { data } = await client.query<{
    modelProjects: ProjectsType[]
    modelSkills: SkillType[]
  }>({
    query: gql`
      query {
        modelSkills(stage: PUBLISHED, first: 2000) {
          id
          title
          slug
          description
          imageSkill {
            url(transformation: { document: { output: { format: png } } })
          }
        }
        modelProjects(stage: PUBLISHED, first: 2000) {
          id
          title
          description
          slug
          projectImage {
            url(transformation: { image: { resize: { width: 1000 } } })
          }
          techsOfProject
          githubUrl
          projectPreview
        }
      }
    `,
  })

  console.log(data)

  return {
    props: {
      projects: data.modelProjects,
      skills: data.modelSkills,
    },
  }
}
