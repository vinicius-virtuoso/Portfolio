import Image from 'next/image'
import { useKeenSlider } from 'keen-slider/react'
import {
  LinkProject,
  ProjectContainer,
  SlideContainer,
  Flex,
  LinkIn,
} from './styles'
import { SectionTitle } from '../SectionTitle'

import { motion } from 'framer-motion'

import 'keen-slider/keen-slider.min.css'
import { ArrowRight, ArrowUpRight } from 'phosphor-react'

interface SlideProjectsProps {
  projects: {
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
  }[]
}

export const SlideProjects = ({ projects }: SlideProjectsProps) => {
  const [sliderRef] = useKeenSlider({
    mode: 'snap',
    slides: {
      origin: 'center',
      perView: 1.1,
      spacing: 18,
    },

    breakpoints: {
      '(min-width: 640px)': {
        slides: {
          origin: 'auto',
          perView: 1.5,
          spacing: 24,
        },
      },
      '(min-width: 800px)': {
        slides: {
          origin: 'auto',
          perView: 1.2,
          spacing: 28,
        },
      },
      '(min-width: 900px)': {
        slides: {
          origin: 'auto',
          perView: 2,
          spacing: 36,
        },
      },
    },
  })

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <>
      <Flex>
        <SectionTitle text="Projetos" />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <LinkIn href="/projects">
            Ver todos <ArrowRight weight="bold" />
          </LinkIn>
        </motion.div>
      </Flex>

      <SlideContainer
        ref={sliderRef}
        className="keen-slider"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
      >
        {projects.map((project) => (
          <div key={project.id} className="keen-slider__slide">
            <ProjectContainer variants={item}>
              <div>
                <Image
                  src={project.projectImage.url}
                  alt={project.title}
                  width={800}
                  height={800}
                />
              </div>
              <div>
                <p>{project.title}</p>
                <span>
                  {project.description.length > 100
                    ? project.description.substring(0, 100).concat('...')
                    : project.description}
                </span>
                <span>
                  {project.description.length > 199
                    ? project.description.substring(0, 199).concat('...')
                    : project.description}
                </span>

                <LinkProject href={`/projects/${project.slug}`}>
                  Ver detalhes <ArrowUpRight weight="bold" />
                </LinkProject>
              </div>
            </ProjectContainer>
          </div>
        ))}
      </SlideContainer>
    </>
  )
}
