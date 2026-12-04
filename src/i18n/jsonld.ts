/* ============================================================
   DATOS ESTRUCTURADOS (schema.org, JSON-LD)
   Se arman desde las mismas fuentes que la página. Los datos
   pendientes (null) se omiten: Google nunca ve un placeholder.
   ============================================================ */
import { DATOS, EMPRESA, PRECIOS } from "./datos";
import { SERVICIOS, FAQ, PLANES, INDUSTRIAS } from "./contenido";
import { tr, type Idioma } from "./idiomas";
import { useT } from "./ui";

const limpiar = <T extends Record<string, unknown>>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length)));

interface Opciones { l: Idioma; url: string; sitio: string; faq?: boolean; planes?: boolean }

export function jsonLd({ l, url, sitio, faq, planes }: Opciones) {
  const t = useT(l);
  const idOrg = `${sitio}#organizacion`;
  const moneda = DATOS.moneda.valor;

  const organizacion = limpiar({
    "@type": "ProfessionalService",
    "@id": idOrg,
    name: EMPRESA.nombre,
    alternateName: EMPRESA.marca,
    slogan: tr(EMPRESA.lema, l),
    description: t("seo.descripcion"),
    url: sitio,
    email: DATOS.correo.valor,
    telephone: DATOS.telefono.valor,
    areaServed: DATOS.regiones.valor ?? undefined,
    address: DATOS.ciudad.valor ? { "@type": "PostalAddress", addressLocality: DATOS.ciudad.valor } : undefined,
    sameAs: [DATOS.linkedin.valor].filter(Boolean),
    knowsAbout: ["Artificial intelligence", "Salesforce", "Process automation", "UX/UI design", "Software development", "Brand identity", "Digital marketing", "Data analytics"],
    knowsLanguage: ["es", "en", "fr"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("serv.eyebrow"),
      itemListElement: SERVICIOS.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: tr(s.nombre, l), description: tr(s.desc, l), provider: { "@id": idOrg } },
      })),
    },
  });

  const grafo: Record<string, unknown>[] = [
    organizacion,
    { "@type": "WebSite", "@id": `${sitio}#sitio`, url: sitio, name: EMPRESA.nombre, inLanguage: ["es", "en", "fr"], publisher: { "@id": idOrg } },
    {
      "@type": "WebPage", "@id": `${url}#pagina`, url, name: t("seo.titulo"), description: t("seo.descripcion"),
      inLanguage: l, isPartOf: { "@id": `${sitio}#sitio` }, about: { "@id": idOrg },
      audience: { "@type": "BusinessAudience", name: INDUSTRIAS.map((i) => tr(i.nombre, l)).join(", ") },
    },
  ];

  if (faq) {
    grafo.push({
      "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: l,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: tr(f.p, l), acceptedAnswer: { "@type": "Answer", text: tr(f.r, l) } })),
    });
  }

  if (planes) {
    grafo.push({
      "@type": "OfferCatalog", "@id": `${url}#planes`, name: t("est.planes.eyebrow"),
      itemListElement: PLANES.map((p) => limpiar({
        "@type": "Offer",
        name: tr(p.nombre, l),
        description: tr(p.para, l),
        seller: { "@id": idOrg },
        // Solo se publica el precio cuando existe y hay moneda definida
        price: moneda && PRECIOS[p.id]?.inicial != null ? PRECIOS[p.id].inicial : undefined,
        priceCurrency: moneda && PRECIOS[p.id]?.inicial != null ? moneda : undefined,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": grafo };
}
