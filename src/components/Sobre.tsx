export default function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="scroll-mt-20 mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1fr_1.4fr] md:px-8">
      <div>
        <p className="font-mono text-sm text-accent">{"// sobre"}</p>
        <h2 id="sobre-titulo" className="mt-2 font-mono text-2xl md:text-3xl">Olá, eu sou o Vinicius</h2>
      </div>
      <div className="space-y-4 leading-relaxed text-muted">
        <p>Sou Assistente de TI no setor automotivo e estudante de Análise e Desenvolvimento de Sistemas. Além do suporte, desenho e mantenho sistemas internos em produção: um portal de relatórios Power BI, integrações de documentos fiscais e automações.</p>
        <p>Gosto de código que dá para confiar: testes, CI, decisões documentadas e cuidado com segurança. Estou migrando para uma posição de desenvolvimento Full Stack e procuro uma vaga júnior onde eu possa evoluir em backend, arquitetura e qualidade de software.</p>
      </div>
    </section>
  );
}
