/* Temas de la propuesta y construcción de rutas. En el sitio final
   queda un solo tema y las rutas pasan a ser /es/, /en/, /fr/. */
import type { Idioma } from "./idiomas";

export const TEMAS = {
  original: {
    n: 1,
    nombre: "Original",
    resumen: "Fiel al diseño entregado: mismas secciones, textos, colores y jerarquía.",
  },
  laboratorio: {
    n: 2,
    nombre: "Laboratorio",
    resumen: "Versión técnica y expandida: diagrama de automatización, casos, preguntas frecuentes y formulario.",
  },
  estudio: {
    n: 3,
    nombre: "Estudio",
    resumen: "Versión editorial y comercial: planes web para clientes, contenido con IA y cotizador.",
  },
} as const;

export type Tema = keyof typeof TEMAS;
export const LISTA_TEMAS = Object.keys(TEMAS) as Tema[];

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const raiz = (p = "") => base + p.replace(/^\//, "");
export const rutaTema = (t: Tema, l: Idioma) => raiz(`${t}/${l}/`);
