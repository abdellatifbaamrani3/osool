/** Moroccan mobile normalisation + validation. */

import type { Content } from "@/content";

/** Key of the message to show, in `ui.errors`. */
export type ErrorCode = keyof Content["ui"]["errors"];

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const EASTERN_ARABIC = "۰۱۲۳۴۵۶۷۸۹";

export function toWesternDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (ch) => {
    const i = ARABIC_INDIC.indexOf(ch);
    if (i >= 0) return String(i);
    const j = EASTERN_ARABIC.indexOf(ch);
    return j >= 0 ? String(j) : ch;
  });
}

/** Digits without the country code or trunk zero, also for "+212 (0)6…". */
function nationalDigits(raw: string): string {
  return toWesternDigits(raw)
    .replace(/\D/g, "")
    .replace(/^(00212|212)/, "")
    .replace(/^0/, "");
}

/** Returns the 9-digit national number starting with 6 or 7, or null. */
export function normalizeMoroccanMobile(raw: string): string | null {
  const national = nationalDigits(raw);
  return /^[67]\d{8}$/.test(national) ? national : null;
}

export function isValidMoroccanMobile(raw: string): boolean {
  return normalizeMoroccanMobile(raw) !== null;
}

/** Display as 06 12 34 56 78 while typing. */
export function formatPhoneDisplay(raw: string): string {
  let digits = toWesternDigits(raw).replace(/\D/g, "");
  if (/^(00212|212)/.test(digits) || /^[67]/.test(digits)) {
    digits = `0${nationalDigits(digits)}`;
  }
  return (digits.slice(0, 10).match(/\d{1,2}/g) ?? []).join(" ");
}

export function phoneForms(national: string) {
  return {
    phone_national: national,
    phone_e164: `+212${national}`,
    phone_digits: `212${national}`,
    phone_local: `0${national}`,
  };
}

export function maskPhoneLocal(national: string): string {
  const local = `0${national}`;
  return `${local.slice(0, 2)} ** ** ${local.slice(6, 8)} ${local.slice(8)}`;
}

export function validateName(name: string): ErrorCode | null {
  const t = name.trim();
  if (!/\p{L}/u.test(t)) return "name_required";
  if (t.length < 2) return "name_short";
  if (t.length > 60) return "name_long";
  if (/[<>]/.test(t)) return "name_symbols";
  return null;
}

export function phoneError(raw: string): ErrorCode | null {
  const national = nationalDigits(raw);
  if (!national) return "phone_required";
  if (/^[58]/.test(national)) return "phone_landline";
  if (national.length < 9) return "phone_short";
  if (!normalizeMoroccanMobile(raw)) return "phone_invalid";
  return null;
}
