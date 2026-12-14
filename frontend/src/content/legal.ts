import type { Lang } from "@/lib/i18n/config";
import { legal as ar, type Legal } from "./ar/legal";
import { legal as en } from "./en/legal";
import { legal as fr } from "./fr/legal";

const legal: Record<Lang, Legal> = { ar, fr, en };

export function getLegal(lang: Lang): Legal {
  return legal[lang];
}
