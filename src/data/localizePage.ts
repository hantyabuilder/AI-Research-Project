import type { ResearchPage } from "../types/research";
import type { Locale } from "../utils/i18n";
import { GROUP1_EN } from "./translationsEnGroup1";
import { GROUP2_EN } from "./translationsEnGroup2";
import { GROUP3_EN } from "./translationsEnGroup3";
import { GROUP4_EN } from "./translationsEnGroup4";
import { GROUP5_EN } from "./translationsEnGroup5";
import { GROUP6_EN } from "./translationsEnGroup6";
import { GROUP7_EN } from "./translationsEnGroup7";

const ALL_EN = {
  ...GROUP1_EN,
  ...GROUP2_EN,
  ...GROUP3_EN,
  ...GROUP4_EN,
  ...GROUP5_EN,
  ...GROUP6_EN,
  ...GROUP7_EN,
};

export function getLocalizedPage(page: ResearchPage, locale: Locale): ResearchPage {
  if (locale === "id") return page;
  const en = ALL_EN[page.id];
  if (!en) return page;
  return {
    ...page,
    summary: en.summary,
    welcomeMessage: en.welcomeMessage,
    starterPrompts: page.starterPrompts.map((sp, i) => {
      const tr = en.starterPrompts[i];
      if (!tr) return sp;
      return {
        ...sp,
        category: tr.category,
        label: tr.label,
        prompt: tr.prompt,
      };
    }),
  };
}
