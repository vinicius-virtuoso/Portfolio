import { ProjectsList } from '@/components/ProjectsList'
import { client } from '@/services/client'
import { gql } from '@apollo/client'
import { GetStaticProps } from 'next'

interface ProjectsType {
  projects: {
    id: string
    title: string
    slug: string
    techsOfProject: string[]
    projectImage: {
      url: string
    }
  }[]
}

export default function Projetos({ projects }: ProjectsType) {
  return <ProjectsList projects={projects} />
}

export const getStaticProps: GetStaticProps = async () => {
  const { data } = await client.query<{
    modelProjects: ProjectsType[]
  }>({
    query: gql`
      query {
        modelProjects(stage: PUBLISHED, first: 999, orderBy: emphasis_DESC) {
          id
          title
          slug
          projectImage {
            url(transformation: { image: { resize: { width: 800 } } })
          }
          techsOfProject
        }
      }
    `,
  })

  const formatData = data.modelProjects

  return {
    props: {
      projects: [...formatData],
    },
    revalidate: 60 * 60 * 36,
  }
}
