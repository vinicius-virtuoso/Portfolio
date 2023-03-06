import NextHead from 'next/head'

interface HeadProps {
  title: string
}

export const Head = ({ title }: HeadProps) => {
  let titleFormatted = ''

  if (!title) {
    titleFormatted = ''
  } else {
    titleFormatted = title
  }

  return (
    <NextHead>
      <title>{`${titleFormatted} | Vinicius Virtuoso`}</title>
      <meta
        name="description"
        content="Portfólio web para apresenta um pou sobre Vinicius Eduardo Virtuoso"
      />
      <meta
        property="og:title"
        content="Vinicius Virtuoso | Desenvolvedor Front End"
      />
      <meta
        property="og:description"
        content="Portfólio Vinicius, Virtuoso, typescript, NextJS, Next.js, nextjs, graphql, GraphCMS"
      />
      <meta
        property="og:image"
        content="https://viniciusvirtuoso.vercel.app/cover-1.png"
      />
      <meta property="og:url" content="https://viniciusvirtuoso.vercel.app" />
      <meta property="og:type" content="website" />
    </NextHead>
  )
}
