import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { BackLink } from '../BackLink'
import {
  Content,
  ButtonDisabled,
  ButtonsGroup,
  ContainerProject,
  ContentDetails,
  DetailsContainer,
  LinkButton,
} from './styles'

interface ProjectDetailsProps {
  project: ProjectsType
}

interface ProjectsType {
  id: string
  title: string
  description: string
  slug: string
  modelSkills: {
    slug: string
    title: string
  }[]
  githubUrl: string
  projectPreview: string
  obsProject: string
  projectImage: {
    url: string
  }
}

export const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  const { isFallback } = useRouter()

  if (isFallback) {
    return (
      <>
        <p>Carregando...</p>
      </>
    )
  }

  return (
    <ContainerProject>
      <BackLink href="/projects" />

      <Content>
        <DetailsContainer>
          <div>
            <Image
              src={project.projectImage.url}
              alt={project.title}
              width={700}
              height={600}
            />
          </div>
          <ButtonsGroup>
            {project.projectPreview ? (
              <LinkButton
                secondary
                href={project.projectPreview}
                target="_blank"
              >
                Ver online
              </LinkButton>
            ) : (
              <ButtonDisabled disabled>Site indisponível</ButtonDisabled>
            )}

            <LinkButton href={project.githubUrl} target="_blank">
              Ir para GitHub
            </LinkButton>
          </ButtonsGroup>

          <ContentDetails>
            <div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>

            <div>
              <h3>Tecnologias utilizadas:</h3>
              <ul>
                {project.modelSkills.map((skill) => (
                  <li key={skill.slug}>{skill.title}</li>
                ))}
              </ul>
            </div>

            {project.obsProject && (
              <div>
                <h3>Observações:</h3>
                <p>{project.obsProject}</p>
              </div>
            )}
          </ContentDetails>
        </DetailsContainer>
      </Content>
    </ContainerProject>
  )
}
