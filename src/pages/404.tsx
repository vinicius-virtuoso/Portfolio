import Head from "next/head";
import Link from "next/link";
import { Page, pageStyles } from "@/components/Page/Page";

export default function NotFound() {
  return (
    <>
      <Head><title>Arquivo não encontrado | Vinicius Virtuoso</title></Head>
      <Page title="erro.txt">
        <div className={pageStyles.pad}>
          <h1 className={pageStyles.h1}>arquivo não encontrado</h1>
          <p className={pageStyles.text}>
            Esse caminho não existe no vinicius.os. <Link className="ul" href="/">Voltar para o README</Link>.
          </p>
        </div>
      </Page>
    </>
  );
}
