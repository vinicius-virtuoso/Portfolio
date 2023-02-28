import { Hero } from '@/components/Hero'
import { SectionTitle } from '@/components/SectionTitle'
import { Separator } from '@/components/Separator'
import { SlideProjects } from '@/components/SlideProjects'
import { client } from '@/services/client'
import { WarperSections } from '@/styles/global'
import { gql } from '@apollo/client'
import { GetStaticProps } from 'next'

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
  return (
    <WarperSections>
      <section>
        <Hero />
        <Separator />
      </section>
      <section>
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
