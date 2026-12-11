import Head from "next/head";

const SITE = "https://viniciusvirtuoso.vercel.app";
export const HOME_DESCRIPTION =
  "Vinicius Virtuoso, desenvolvedor front-end em Florianópolis. Projetos com React, Next.js e TypeScript.";

interface Props { title: string; description: string; path: string; image?: string }

export function Seo({ title, description, path, image = "/cover-1.png" }: Props) {
  const full = `${title} | Vinicius Virtuoso`;
  const img = image.startsWith("http") ? image : SITE + image;
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={img} />
      <meta property="og:url" content={SITE + path} />
      <meta property="og:type" content="website" />
      <link rel="canonical" href={SITE + path} />
    </Head>
  );
}
