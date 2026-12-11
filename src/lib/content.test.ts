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

test("a 429 from Hygraph is retried instead of failing the build", async () => {
  const realFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    if (calls === 1) return new Response("", { status: 429, headers: { "Retry-After": "0" } });
    return Response.json({ data: { modelProjects: [{ slug: "x", title: "X" }] } });
  }) as typeof fetch;
  process.env.NEXT_PUBLIC_GRAPH_API_URL = "https://hygraph.test";
  try {
    const p = await getProject("x");
    assert.equal(p?.slug, "x");
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.NEXT_PUBLIC_GRAPH_API_URL;
  }
});
