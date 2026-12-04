/* ============================================================
   IDIOMAS · una URL por idioma (/es/, /en/, /fr/) para SEO.
   Agregar un idioma = sumarlo aquí y completar sus textos.
   ============================================================ */
export const IDIOMAS = ["es", "en", "fr"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export type Texto = Record<Idioma, string>;
export type Lista = Record<Idioma, string[]>;

export const IDIOMA_BASE: Idioma = "es";

export const NOMBRE_IDIOMA: Record<Idioma, { corto: string; largo: string; og: string }> = {
  es: { corto: "ES", largo: "Español", og: "es_MX" },
  en: { corto: "EN", largo: "English", og: "en_US" },
  fr: { corto: "FR", largo: "Français", og: "fr_FR" },
};

export const esIdioma = (v: unknown): v is Idioma => IDIOMAS.includes(v as Idioma);

/** Devuelve el texto en el idioma pedido; si falta, cae al español. */
export const tr = (t: Texto | string, l: Idioma): string =>
  typeof t === "string" ? t : t[l] ?? t[IDIOMA_BASE];
