import Image from 'next/image'
import { useKeenSlider } from 'keen-slider/react'
import { LinkProject, ProjectContainer, SlideContainer } from './styles'
import { SectionTitle } from '../SectionTitle'
import { motion } from 'framer-motion'

import 'keen-slider/keen-slider.min.css'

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

// mode: 'free-snap',
// slides: {
//   origin: 'center',
//   perView: 1.1,
//   spacing: 18,
// },
// breakpoints: {
//   '(min-width: 640px)': {
//     slides: {
//       origin: 'auto',
//       perView: 1.5,
//       spacing: 32,
//     },
//   },
// },

export const SlideProjects = ({ projects }: SlideProjectsProps) => {
  const [sliderRef] = useKeenSlider(
    {
      mode: 'free-snap',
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
            spacing: 32,
          },
        },
      },
      loop: true,
    },

    [
      (slider) => {
        let timeout: ReturnType<typeof setTimeout>
        let mouseOver = false
        function clearNextTimeout() {
          clearTimeout(timeout)
        }
        function nextTimeout() {
          clearTimeout(timeout)
          if (mouseOver) return
          timeout = setTimeout(() => {
            slider.next()
          }, 2000)
        }
        slider.on('created', () => {
          slider.container.addEventListener('mouseover', () => {
            mouseOver = true
            clearNextTimeout()
          })
          slider.container.addEventListener('mouseout', () => {
            mouseOver = false
            nextTimeout()
          })
          nextTimeout()
        })
        slider.on('dragStarted', clearNextTimeout)
        slider.on('animationEnded', nextTimeout)
        slider.on('updated', nextTimeout)
      },
    ]
  )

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
      <SectionTitle text="Projetos" />
      <SlideContainer
        ref={sliderRef}
        className="keen-slider"
        initial="hidden"
        whileInView="visible"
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
                  {project.description.substring(0, 105).concat('...')}
                </span>
                <span>
                  {project.description.substring(0, 160).concat('...')}
                </span>
                <span>
                  {project.description.substring(0, 160).concat('...')}
                </span>
                <span>
                  {project.description.substring(0, 380).concat('...')}
                </span>
                <span>
                  {project.description.length > 680
                    ? project.description.substring(0, 680)
                    : project.description}
                </span>

                <LinkProject href={`/projects/${project.slug}`}>
                  Ver detalhes
                </LinkProject>
              </div>
            </ProjectContainer>
          </div>
        ))}
      </SlideContainer>
    </>
  )
}
