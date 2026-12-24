import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { getProjetos, getProjeto, getListados } from "./content.ts";

function pasta(arquivos: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "proj-"));
  for (const [nome, conteudo] of Object.entries(arquivos)) fs.writeFileSync(path.join(dir, nome), conteudo);
  return dir;
}

const fm = (ordem: number, extra = "") =>
  `---\ntitulo: P${ordem}\nresumo: Resumo\nstack: [TypeScript]\nordem: ${ordem}\nstatus: no-ar\n${extra}---\ncorpo\n`;

test("ordena por ordem e deriva o slug do nome do arquivo", () => {
  const dir = pasta({ "b.mdx": fm(2), "a.mdx": fm(1) });
  assert.deepEqual(getProjetos(dir).map((p) => p.slug), ["a", "b"]);
});

test("campo obrigatório faltando derruba com o nome do arquivo e do campo", () => {
  const dir = pasta({ "x.mdx": "---\ntitulo: X\n---\n" });
  assert.throws(() => getProjetos(dir), /x\.mdx.*resumo/);
});

test("link inválido é recusado", () => {
  const dir = pasta({ "x.mdx": fm(1, "demo: nao-e-url\n") });
  assert.throws(() => getProjetos(dir), /demo/);
});

test("demo e código são opcionais", () => {
  const [p] = getProjetos(pasta({ "x.mdx": fm(1) }));
  assert.equal(p.demo, undefined);
  assert.equal(p.codigo, undefined);
});

test("slug inexistente devolve undefined", () => {
  assert.equal(getProjeto("nao-existe", pasta({ "a.mdx": fm(1) })), undefined);
});

test("toda tela citada existe em public/", () => {
  for (const p of getProjetos()) for (const t of p.telas) assert.ok(fs.existsSync(path.join("public", t.src)), `${p.slug}: ${t.src}`);
});

test("todos os projetos reais do repositório são válidos", () => {
  const projetos = getProjetos();
  assert.ok(projetos.length >= 3);
  assert.ok(projetos.some((p) => p.destaque));
});

test("projeto entra na lista por padrão e pode ser deixado de fora", () => {
  const dir = pasta({ "a.mdx": fm(1), "b.mdx": fm(2, "listado: false\n") });
  assert.deepEqual(getListados(dir).map((p) => p.slug), ["a"]);
  assert.ok(getProjeto("b", dir), "a página direta continua existindo");
});

test("a lista pública tem Lumen, Tombo, Stackmap e o portal", () => {
  assert.deepEqual(getListados().map((p) => p.slug), ["lumen", "tombo", "stackmap", "portal-bi"]);
});
