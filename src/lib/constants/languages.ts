export const SUPPORTED_LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "Portuguese",
  "German",
  "Japanese",
  "Chinese",
  "Korean",
  "Arabic",
  "Hindi",
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
