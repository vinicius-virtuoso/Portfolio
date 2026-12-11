import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { mono, sans, serif } from "@/styles/fonts";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${mono.variable} ${sans.variable} ${serif.variable}`} style={{ fontFamily: "var(--font-mono)" }}>
      <Component {...pageProps} />
    </div>
  );
}
