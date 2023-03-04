import Image from 'next/image'
import { ArrowLeft } from 'phosphor-react'
import { useCallback, useEffect, useState } from 'react'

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

interface ProjectsProps {
  projects: projectsType[]
}

interface projectsType {
  id: string
  title: string
  slug: string
  techsOfProject: string[]
  projectImage: {
    url: string
  }
}

export const ProjectsList = ({ projects }: ProjectsProps) => {
  const [filterProjects, setFilterProjects] = useState<projectsType[]>(
    [] as projectsType[]
  )
  const [value, setValue] = useState('')
  const projectsMount = projects.map(
    (project) =>
      (project = {
        ...project,
        techsOfProject: project.techsOfProject.map((tech) =>
          tech.toLowerCase()
        ),
      })
  )

  const handleChangesFilter = useCallback(
    (word: string) => {
      if (word.trim() !== '') {
        const projectsFiltered = filterProjects.filter(
          (project) =>
            project.techsOfProject.find((tech) =>
              tech
                .toLowerCase()
                .replace(/[^\w\s]|_/g, '')
                .replace(/\s+/g, '')
                .startsWith(
                  word
                    .toLowerCase()
                    .replace(/[^\w\s]|_/g, '')
                    .replace(/\s+/g, '')
                )
            ) ||
            project.title.toLowerCase().startsWith(word.toLowerCase()) ||
            project.title.toLowerCase().includes(word.toLowerCase())
        )

        setFilterProjects(projectsFiltered)
      } else {
        setFilterProjects([...projectsMount])
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [value]
  )

  useEffect(() => {
    setFilterProjects([...projectsMount])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    handleChangesFilter(value)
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
          {filterProjects.length !== 0 ? (
            filterProjects.map((project) => (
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
        </AnimatePresence>
      </Content>
    </ContainerList>
  )
}
