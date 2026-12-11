import next from "eslint-config-next";

const config = [
  { ignores: [".next/**", "node_modules/**", ".superpowers/**", "docs/**", "next-env.d.ts"] },
  ...next,
];

export default config;
