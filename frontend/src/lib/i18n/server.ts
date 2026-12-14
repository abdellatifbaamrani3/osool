import "server-only";
import { cookies } from "next/headers";
import { getContent } from "@/content";
import { getLegal } from "@/content/legal";
import { DEFAULT_LANG, LANG_COOKIE, isLang, type Lang } from "./config";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(value) ? value : DEFAULT_LANG;
}

/** Copy for the visitor's language, for server components. */
export async function getServerContent() {
  return getContent(await getLang());
}

export async function getServerLegal() {
  return getLegal(await getLang());
}
