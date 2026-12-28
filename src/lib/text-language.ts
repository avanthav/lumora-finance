const SINHALA_LETTERS = /[\u0D80-\u0DFF]/g;
const LATIN_LETTERS = /[a-z]/gi;

/** Main language of chat text, so screen readers use the right voice. */
export function getTextLanguage(text: string): "si" | "en" {
  const sinhalaCount = text.match(SINHALA_LETTERS)?.length ?? 0;
  const latinCount = text.match(LATIN_LETTERS)?.length ?? 0;
  return sinhalaCount > latinCount ? "si" : "en";
}
