import { test } from "node:test";
import assert from "node:assert/strict";
import { summarize, emailFromMailto, getProject, getProjectSlugs, getHome } from "./content.ts";

delete process.env.NEXT_PUBLIC_GRAPH_API_URL;

test("summarize cuts a long first sentence at a word boundary", () => {
  assert.equal(summarize("Um projeto fullstack simples para gestão de tarefas."), "Um projeto fullstack simples para gestão…");
});

test("summarize keeps a short sentence and drops the period", () => {
  assert.equal(summarize("Galeria e carrinho."), "Galeria e carrinho");
});

test("summarize uses only the first sentence", () => {
  assert.equal(summarize("Primeira frase. Segunda frase longa."), "Primeira frase");
});

test("summarize of empty text is empty", () => {
  assert.equal(summarize(""), "");
});

test("emailFromMailto strips the mailto prefix", () => {
  assert.equal(emailFromMailto("mailto:a@b.dev"), "a@b.dev");
});

test("emailFromMailto keeps a bare address", () => {
  assert.equal(emailFromMailto("a@b.dev"), "a@b.dev");
});

test("emailFromMailto of missing value is empty", () => {
  assert.equal(emailFromMailto(undefined), "");
});

test("without the env var, an unknown slug resolves to null", async () => {
  assert.equal(await getProject("nao-existe"), null);
});

test("without the env var, slugs come from the fixtures", async () => {
  const slugs = await getProjectSlugs();
  assert.ok(slugs.length >= 5);
  assert.ok(slugs.includes("siteset"));
});

test("home features at most four projects and has details for every project", async () => {
  const home = await getHome();
  assert.ok(home.featured.length <= 4);
  assert.equal(home.details.length, home.projects.length);
});
