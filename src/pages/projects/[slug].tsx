import { Head } from '@/components/Head'
import { ProjectDetails } from '@/components/ProjectDetails'
import { client } from '@/services/client'
import { gql } from '@apollo/client'
import { GetStaticPaths, GetStaticProps } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

interface ProjectProps {
  project: ProjectsType
}

interface ProjectsType {
  id: string
  title: string
  description: string
  slug: string
  githubUrl: string
  projectPreview: string
  obsProject: string
  modelSkills: {
    slug: string
    title: string
  }[]
  projectImage: {
    url: string
  }
}

export default function Project({ project }: ProjectProps) {
  const { isFallback } = useRouter()

  if (isFallback) {
    return (
      <>
        <Head title="Projeto: " />
        <p>Carregando...</p>
      </>
    )
  }

  return (
    <>
      <Head title={`Projeto: ${project.title}`} />
      <section>
        <ProjectDetails project={project} />
      </section>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [{ params: { slug: 'habits' } }],
    fallback: true,
  }
}

export const getStaticProps: GetStaticProps<any, { slug: string }> = async ({
  params,
}) => {
  const { data } = await client.query<{
    modelProjects: ProjectsType[]
  }>({
    query: gql`
      query ModelProject($slug: String) {
        modelProjects(where: { slug: $slug }) {
          id
          slug
          title
          description
          githubUrl
          projectPreview
          obsProject
          modelSkills {
            slug
            title
          }
          projectImage {
            url(transformation: { image: { resize: { width: 700 } } })
          }
        }
      }
    `,
    variables: {
      slug: params?.slug,
    },
  })

  return {
    props: {
      project: data.modelProjects[0],
    },
  }
}
