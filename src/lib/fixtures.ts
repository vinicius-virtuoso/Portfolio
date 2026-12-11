import type { Personal, Project } from "./content.ts";

const IMG = "https://sa-east-1.graphassets.com/ATUBMARFtTzK1Fbgnv3Gkz/resize=width:700/";

export const personal: Personal = {
  title: "Vinicius Virtuoso",
  subtitle: "Dev front-end. Faço interfaces rápidas e acessíveis com React e Next.js.",
  description:
    "Tenho 27 anos, sou de Florianópolis–SC e estudante de Análise e Desenvolvimento de Sistemas. Programo desde 2021, desenvolvendo projetos pessoais e de cursos para colocar em prática tudo o que aprendo. Busco minha primeira oportunidade para evoluir profissionalmente e contribuir em projetos desafiadores e inovadores.",
  socials: {
    github: "https://github.com/vinicius-virtuoso",
    linkedIn: "https://www.linkedin.com/in/vinicius-virtuoso",
    email: "mailto:vinicius@exemplo.dev",
  },
  personalImage: { url: "https://sa-east-1.graphassets.com/ATUBMARFtTzK1Fbgnv3Gkz/resize=width:500/8xt6dXzQPOOTxhtCqdta" },
};

const skill = (title: string) => ({ slug: title.toLowerCase().replace(/[^a-z0-9]/g, ""), title });

// newest first, like the real query; the first four are the featured ones
export const projects: Project[] = [
  {
    id: "1", slug: "siteset", title: "Site.set",
    description: "Este projeto é uma aplicação web composta por uma landing page e uma rota dedicada a artigos de blog. Ele foi desenvolvido com foco em performance, organização e experiência do usuário.",
    projectImage: { url: IMG + "cmj3ophbj0guc07iyq6hwxt4c" },
    modelSkills: ["Next.js", "TypeScript", "Tailwindcss", "Velite"].map(skill),
    githubUrl: "https://github.com/vinicius-virtuoso", projectPreview: "https://example.com", obsProject: null,
  },
  {
    id: "2", slug: "mytodos", title: "MyToDoS",
    description: "Um projeto fullstack simples para gestão de tarefas.",
    projectImage: { url: IMG + "r0CNlG8YSl6nuvnVtxcI" },
    modelSkills: ["React.js", "Node.js", "Express.js"].map(skill),
    githubUrl: "https://github.com/vinicius-virtuoso/MyToDoS", projectPreview: null, obsProject: null,
  },
  {
    id: "3", slug: "ecommerce-product-page", title: "Página de produto de um E-commerce",
    description: "Esse é um projeto que simula uma pagina de produto de um E-commerce.",
    projectImage: { url: IMG + "Xnc98ML2SFayy1Ezj5WZ" },
    modelSkills: ["React.js", "TypeScript"].map(skill),
    githubUrl: "https://github.com/vinicius-virtuoso/ecommerce-product-page", projectPreview: "https://example.com", obsProject: null,
  },
  {
    id: "4", slug: "interactive-comments-section", title: "Seção de comentários interativos",
    description: "Essa é uma Seção de comentários interativos onde o usuário pode comentar e responder comentários.",
    projectImage: { url: IMG + "v41IXEtSPGDzXS8ZILDw" },
    modelSkills: ["React.js", "Redux"].map(skill),
    githubUrl: "https://github.com/vinicius-virtuoso/Interactive-comments-section", projectPreview: "https://example.com", obsProject: "Feito a partir de um desafio do Frontend Mentor.",
  },
  {
    // no image and no preview on purpose: covers the empty states
    id: "5", slug: "kenzie-hub", title: "Kenzie Hub",
    description: "Uma web plataforma onde você pode se cadastrar e organizar suas competências.",
    projectImage: null,
    modelSkills: ["React.js", "Styled-Components"].map(skill),
    githubUrl: "https://github.com/vinicius-virtuoso/kenzie-hub", projectPreview: null, obsProject: null,
  },
];
