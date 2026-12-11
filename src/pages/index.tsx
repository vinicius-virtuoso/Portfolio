import type { GetStaticProps } from "next";
import { getHome, type Personal } from "@/lib/content";

export default function Home({ personal }: { personal: Personal }) {
  return <h1>{personal.title}</h1>;
}

export const getStaticProps: GetStaticProps = async () => {
  const { personal } = await getHome();
  return { props: { personal }, revalidate: 86400 };
};
