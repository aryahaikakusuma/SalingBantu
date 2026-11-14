import next from "eslint-config-next/core-web-vitals";

const config = [
  ...next,
  {
    ignores: ["legacy/**", ".next/**", "node_modules/**", "next-env.d.ts"],
  },
];

export default config;
