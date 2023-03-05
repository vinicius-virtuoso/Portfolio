import Image from 'next/image'
import { ArrowLeft } from 'phosphor-react'
import { useEffect, useState } from 'react'

import { SearchProject } from '../SearchProject'
import {
  BackButton,
  CardContainer,
  CardDetails,
  CardProject,
  ContainerList,
  Content,
  EmptyCard,
} from './styles'

import { AnimatePresence, motion } from 'framer-motion'

import { gql, useQuery } from '@apollo/client'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { SkeletonComponent } from '../SkeletonCard'

interface ProjectsType {
  id: string
  title: string
  slug: string
  techsOfProject: string[]
  projectImage: {
    url: string
  }
}

export const ProjectsList = () => {
  const [value, setValue] = useState('')
  const { data, loading, error, refetch } = useQuery<{
    modelProjects: ProjectsType[]
  }>(
    gql`
      query ModelProjects($word: String) {
        modelProjects(
          stage: PUBLISHED
          first: 999
          where: {
            OR: [
              { title_contains: $word }
              { modelSkills_some: { slug_contains: $word } }
            ]
          }
        ) {
          id
          slug
          title
          projectImage {
            url(transformation: { image: { resize: { width: 700 } } })
          }
        }
      }
    `,
    {
      variables: {
        word: value
          .trim()
          .replace(/[^\w\s]|_/g, '')
          .replace(/\s+/g, ''),
      },
    }
  )

  useEffect(() => {
    refetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <ContainerList>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <BackButton href="/">
          <ArrowLeft />
          Voltar
        </BackButton>
      </motion.div>
      <div>
        <SearchProject setValue={setValue} value={value} />
      </div>
      <Content
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        variants={container}
        layout
      >
        <AnimatePresence>
          {loading ? (
            <>
              <SkeletonComponent />
              <SkeletonComponent />
              <SkeletonComponent />
              <SkeletonComponent />
              <SkeletonComponent />
            </>
          ) : (
            <>
              {data?.modelProjects.length !== 0 ? (
                data?.modelProjects.map((project) => (
                  <CardContainer key={project.id} layout>
                    <CardProject href={`/projects/${project.slug}`}>
                      <Image
                        src={project.projectImage.url}
                        alt={project.title}
                        width={300}
                        height={200}
                      />
                      <CardDetails>
                        <p>{project.title}</p>
                      </CardDetails>
                    </CardProject>
                  </CardContainer>
                ))
              ) : (
                <EmptyCard initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h4>Nenhum projeto encontrado!</h4>
                  <span>Pesquise por outro nome ou tecnologia.</span>
                </EmptyCard>
              )}
            </>
          )}
        </AnimatePresence>
      </Content>
    </ContainerList>
  )
}
