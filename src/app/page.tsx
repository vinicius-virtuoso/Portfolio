import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Areas from "@/components/Areas";
import Sobre from "@/components/Sobre";
import Projetos from "@/components/Projetos";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";
import { LINKS, SITE_URL } from "@/lib/site";

const perfil = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: { "@type": "Person", name: "Vinicius Virtuoso", url: SITE_URL, jobTitle: "Desenvolvedor Full Stack | Backend", sameAs: [LINKS.github, LINKS.linkedin] },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(perfil) }} />
      <Header />
      <main id="conteudo">
        <Hero />
        <Areas />
        <Projetos />
        <Sobre />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
