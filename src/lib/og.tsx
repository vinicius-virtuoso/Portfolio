import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function imagemOg(titulo: string, texto: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#17181b", color: "#e8eaed" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#5eff9c" }}>viniciusvirtuoso.com</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15 }}>{titulo}</div>
          <div style={{ display: "flex", fontSize: 32, lineHeight: 1.4, color: "#9aa0a8" }}>{texto}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>Vinicius Virtuoso · Desenvolvedor Full Stack | Backend</div>
      </div>
    ),
    OG_SIZE,
  );
}
