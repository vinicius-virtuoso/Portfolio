import { client } from '@/services/client'
import { gql } from '@apollo/client'
import { GetStaticPaths, GetStaticProps } from 'next'
import React from 'react'

interface ProjectProps {
  project: ProjectsType
}

interface ProjectsType {
  id: string
  title: string
  description: string
  slug: string
  modelSkills: string[]
  projectImage: {
    url: string
  }
}

export default function Project({ project }: ProjectProps) {
  return <div>{project?.title}</div>
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [
      { params: { slug: 'habits' } },
      { params: { slug: 'ignite-shop' } },
      { params: { slug: 'sort-you-techs' } },
    ],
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
          modelSkills {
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

  console.log(data.modelProjects[0])

  return {
    props: {
      project: data.modelProjects[0],
    },
  }
}
