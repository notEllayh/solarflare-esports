// Turns a flag emoji (e.g. from the API) into a plain country code like "NG".
// Plain text such as "NG" or "Nigeria" is returned unchanged.
export function countryLabel(value?: string | null): string {
  if (!value) return "";
  const cps = Array.from(value);
  const isFlag = cps.length >= 2 && cps.every((c) => {
    const n = c.codePointAt(0) ?? 0;
    return n >= 0x1f1e6 && n <= 0x1f1ff;
  });
  if (!isFlag) return value.replace(/[\u{1F300}-\u{1FAFF}\u{FE0F}]/gu, "").trim();
  return cps.map((c) => String.fromCharCode((c.codePointAt(0) as number) - 0x1f1e6 + 65)).join("");
}
