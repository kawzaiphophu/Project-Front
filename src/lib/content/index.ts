import type { Locale } from "../site";
import { en, type Content } from "./en";
import { th } from "./th";

const content: Record<Locale, Content> = { en, th };

export const getContent = (locale: Locale): Content => content[locale];
export type { Content };
