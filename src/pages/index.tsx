import { Hero } from '@/components/Hero'
import { motion } from 'framer-motion'
import { Separator } from '@/components/Separator'
import { SlideProjects } from '@/components/SlideProjects'
import { client } from '@/services/client'
import { WarperSections } from '@/styles/global'
import { gql } from '@apollo/client'
import { GetStaticProps } from 'next'
import { useEffect, useRef, useState } from 'react'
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
  const [sss, setSss] = useState<any>()

  useEffect(() => {
    console.log(sss)
  }, [sss])

  return (
    <WarperSections>
      <motion.section
        id="hero"
        onViewportEnter={() => {
          handleScrollActiveLink('hero')
        }}
      >
        <Hero />
        <Separator />
      </motion.section>
      <motion.section
        id="projects"
        onViewportEnter={() => {
          handleScrollActiveLink('projects')
        }}
      >
        <SlideProjects projects={projects} />
      </motion.section>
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
