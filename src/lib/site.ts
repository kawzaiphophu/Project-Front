// Facts that are the same in every language. Translated copy lives in ./content/{en,th}.ts.

export const site = {
  name: "Somboon Zaiphophu",
  nickname: "Kaw",
  url: "https://project-front-ten.vercel.app",
  email: "kawzaiphophu@gmail.com",
  github: "kawzaiphophu",
};

export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  kind: string;
  summary: string;
  highlights?: string[];
  tags?: string[];
  links: Link[];
};

export type Case = {
  id: "allkons" | "ascend";
  project: string;
  title: string;
  problem: string;
  did: string[];
  outcome: string[];
};

export const ticker = {
  top: ["TypeScript", "Next.js", "NestJS", "*Elasticsearch", "Kafka", "React Native"],
  bottom: ["Vue", "Nuxt", "MySQL", "Redis", "*Gemini Live", "Figma"],
};
