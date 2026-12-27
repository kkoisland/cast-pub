import type { Locale } from "./types";

export const SITE_URL = "https://blog.kkoisland.com";

// Also update <title> in index.html when changing this
export const SITE_NAME = "Tech Tidbits";

export const ENABLE_MULTILINGUAL = true;

export const LOCALE_JA: Locale = "ja";
export const LOCALE_EN: Locale = "en";

export const LOCALES: { code: Locale; label: string }[] = [
	{ code: "ja", label: "日本語" },
	{ code: "en", label: "English" },
];
