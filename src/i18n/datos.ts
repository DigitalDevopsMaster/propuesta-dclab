/* ============================================================
   DATOS DE LA EMPRESA · fuente única.
   Todo lo que vale `null` es PENDIENTE: el sitio lo muestra con
   recuadro punteado, lo cuenta en la banda de la propuesta y lo
   omite del JSON-LD (Google nunca ve un placeholder).
   Al llenar un valor aquí, se actualiza en los 3 temas, los 3
   idiomas, los datos estructurados y el cotizador.
   ============================================================ */
import type { Texto } from "./idiomas";

export interface Dato {
  valor: string | null;
  /** Texto del placeholder, tal como venía en el documento de requerimientos */
  marcador: Texto;
  /** Para la lista de pendientes */
  nota: string;
}

const d = (marcador: Texto, nota: string, valor: string | null = null): Dato => ({ valor, marcador, nota });

export const EMPRESA = {
  nombre: "DCLab",
  marca: "DC.Lab",
  lema: { es: "Los detalles cuentan.", en: "Details count.", fr: "Les détails comptent." } satisfies Texto,
};

export const DATOS = {
  correo: d({ es: "[TU CORREO]", en: "[YOUR EMAIL]", fr: "[VOTRE E-MAIL]" }, "Correo de contacto"),
  telefono: d({ es: "[TELÉFONO]", en: "[PHONE]", fr: "[TÉLÉPHONE]" }, "Teléfono con lada internacional"),
  ciudad: d({ es: "[CIUDAD, PAÍS]", en: "[CITY, COUNTRY]", fr: "[VILLE, PAYS]" }, "Ciudad y país de la oficina"),
  regiones: d({ es: "[REGIONES]", en: "[REGIONS]", fr: "[RÉGIONS]" }, "Regiones donde trabajan (ej. Norteamérica, Europa y Latinoamérica)"),
  agenda: d({ es: "[ENLACE DE AGENDA]", en: "[BOOKING LINK]", fr: "[LIEN DE RÉSERVATION]" }, "Enlace para agendar llamada (Cal.com, Calendly, HubSpot…)"),
  linkedin: d({ es: "[LINKEDIN]", en: "[LINKEDIN]", fr: "[LINKEDIN]" }, "Página de LinkedIn de la empresa"),
  dominio: d({ es: "[DOMINIO]", en: "[DOMAIN]", fr: "[DOMAINE]" }, "Dominio final (canonical, sitemap y datos estructurados)"),
  proyectos: d({ es: "[N]", en: "[N]", fr: "[N]" }, "Número de proyectos entregados"),
  paises: d({ es: "[N]", en: "[N]", fr: "[N]" }, "Número de países con clientes"),
  moneda: d({ es: "[MONEDA]", en: "[CURRENCY]", fr: "[DEVISE]" }, "Moneda de los precios (USD, MXN, EUR…)"),
} satisfies Record<string, Dato>;

export type ClaveDato = keyof typeof DATOS;

/** Pendientes que no son un solo dato (se listan junto con los DATOS vacíos). */
export const PENDIENTES_EXTRA: string[] = [
  "Logotipo en vector (SVG); hoy se reconstruye con texto",
  "Imagen para redes (Open Graph) definitiva",
  "Casos de éxito reales: cliente, reto y resultado medible (tema Laboratorio)",
  "Testimonio de un cliente con nombre y cargo (tema Laboratorio)",
  "Precios de planes web y extras (tema Estudio)",
  "Videos de muestra hechos con IA (tema Estudio)",
  "Revisión nativa de la traducción al francés",
  "Destino del formulario de contacto (correo, CRM o Salesforce)",
];

/** Precios: `null` = por cotizar. Números, en la moneda de DATOS.moneda. */
export const PRECIOS: Record<string, { inicial: number | null; mensual: number | null }> = {
  presencia: { inicial: null, mensual: null },
  crecimiento: { inicial: null, mensual: null },
  plataforma: { inicial: null, mensual: null },
  videos: { inicial: null, mensual: null },
  avatares: { inicial: null, mensual: null },
  redes: { inicial: null, mensual: null },
  foto: { inicial: null, mensual: null },
  app: { inicial: null, mensual: null },
  chatbot: { inicial: null, mensual: null },
  pauta: { inicial: null, mensual: null },
};

export const valor = (k: ClaveDato) => DATOS[k].valor;

export const pendientes = (): string[] => [
  ...Object.values(DATOS).filter((x) => x.valor == null).map((x) => x.nota),
  ...PENDIENTES_EXTRA,
];
