// Country list for the WhatsApp step: flag, name and dial code, built from libphonenumber's data.
import { getCountries, getCountryCallingCode, getExampleNumber, type CountryCode } from "libphonenumber-js/min";
import examples from "libphonenumber-js/mobile/examples";

export type Country = { code: CountryCode; name: string; dial: string; flag: string };

const flag = (code: string) =>
  String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

let cache: Country[] | null = null;
export function countries(): Country[] {
  if (cache) return cache;
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {}
  cache = getCountries()
    .map((code) => ({
      code,
      name: names?.of(code) || code,
      dial: `+${getCountryCallingCode(code)}`,
      flag: flag(code),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return cache;
}

/** Best guess at the visitor's country from the browser language (en-GB → GB), else US. */
export function guessCountry(): CountryCode {
  const all = new Set<string>(getCountries());
  for (const lang of typeof navigator !== "undefined" ? navigator.languages || [navigator.language] : []) {
    const region = lang.split("-")[1]?.toUpperCase();
    if (region && all.has(region)) return region as CountryCode;
  }
  return "US";
}

/** A real-looking mobile number for the picked country, used as the placeholder. */
export function examplePlaceholder(code: CountryCode) {
  try {
    return getExampleNumber(code, examples)?.formatNational() ?? "";
  } catch {
    return "";
  }
}
