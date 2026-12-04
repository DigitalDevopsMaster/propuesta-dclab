/* ============================================================
   CONTENIDO · textos de las listas en ES / EN / FR.
   ES y EN son los del documento de requerimientos; FR es
   traducción propia pendiente de revisión nativa.
   ============================================================ */
import type { Lista, Texto } from "./idiomas";

const NB = " "; // espacio fino antes de ? ! : ; en francés

/* ---------- Pilares del héroe ---------- */
export const PILARES: Texto[] = [
  { es: "Estrategia", en: "Strategy", fr: "Stratégie" },
  { es: "UX/UI y diseño de marca", en: "UX/UI & brand design", fr: "UX/UI et design de marque" },
  { es: "Automatización con IA y Salesforce", en: "AI & Salesforce automation", fr: "Automatisation IA et Salesforce" },
  { es: "Crecimiento", en: "Growth", fr: "Croissance" },
];
/** Pilar resaltado en el diseño original (03) */
export const PILAR_DESTACADO = 2;

/* ---------- Servicios ---------- */
export interface Servicio { id: string; icono: string; nombre: Texto; desc: Texto; incluye: Lista }
export const SERVICIOS: Servicio[] = [
  {
    id: "consultoria", icono: "brujula",
    nombre: { es: "Consultoría tecnológica", en: "Technology consulting", fr: "Conseil technologique" },
    desc: {
      es: "Hojas de ruta, arquitectura y estrategia digital para organizaciones complejas.",
      en: "Roadmaps, architecture and digital strategy for complex organizations.",
      fr: "Feuilles de route, architecture et stratégie numérique pour les organisations complexes.",
    },
    incluye: {
      es: ["Diagnóstico tecnológico", "Arquitectura de soluciones", "Hoja de ruta priorizada"],
      en: ["Technology assessment", "Solution architecture", "Prioritized roadmap"],
      fr: ["Diagnostic technologique", "Architecture de solutions", "Feuille de route priorisée"],
    },
  },
  {
    id: "ia", icono: "chispa",
    nombre: { es: "IA y automatización de procesos", en: "AI & process automation", fr: "IA et automatisation des processus" },
    desc: {
      es: "Flujos inteligentes que eliminan el trabajo manual y reducen costos operativos.",
      en: "Intelligent workflows that remove manual work and cut operating costs.",
      fr: "Des flux intelligents qui suppriment le travail manuel et réduisent les coûts opérationnels.",
    },
    incluye: {
      es: ["Agentes y asistentes con IA", "Automatización de documentos", "Integración con tus sistemas"],
      en: ["AI agents and assistants", "Document automation", "Integration with your systems"],
      fr: ["Agents et assistants IA", "Automatisation documentaire", "Intégration à vos systèmes"],
    },
  },
  {
    id: "salesforce", icono: "nube",
    nombre: { es: "Salesforce", en: "Salesforce", fr: "Salesforce" },
    desc: {
      es: "Implementación, integración y optimización hechas a la medida de tu negocio.",
      en: "Implementation, integration and optimization built around your business.",
      fr: "Implémentation, intégration et optimisation sur mesure pour votre entreprise.",
    },
    incluye: {
      es: ["Sales, Service y Marketing Cloud", "Migraciones e integraciones", "Soporte y optimización continua"],
      en: ["Sales, Service & Marketing Cloud", "Migrations and integrations", "Ongoing support and optimization"],
      fr: ["Sales, Service et Marketing Cloud", "Migrations et intégrations", "Support et optimisation continus"],
    },
  },
  {
    id: "software", icono: "codigo",
    nombre: { es: "Desarrollo de software y web", en: "Software & web development", fr: "Développement logiciel et web" },
    desc: {
      es: "Plataformas, apps y sitios a la medida, diseñados para escalar globalmente.",
      en: "Custom platforms, apps and websites, engineered to scale globally.",
      fr: "Plateformes, applications et sites sur mesure, conçus pour évoluer à l’échelle mondiale.",
    },
    incluye: {
      es: ["Aplicaciones web y portales", "Apps móviles", "APIs e integraciones"],
      en: ["Web apps and portals", "Mobile apps", "APIs and integrations"],
      fr: ["Applications web et portails", "Applications mobiles", "API et intégrations"],
    },
  },
  {
    id: "ux", icono: "cursor",
    nombre: { es: "Diseño UX/UI", en: "UX/UI design", fr: "Design UX/UI" },
    desc: {
      es: "Investigación de usuarios, journeys, prototipos e interfaces que da gusto usar.",
      en: "User research, journeys, prototypes and interfaces people love to use.",
      fr: "Recherche utilisateur, parcours, prototypes et interfaces agréables à utiliser.",
    },
    incluye: {
      es: ["Investigación con usuarios", "Prototipos clicables", "Sistemas de diseño"],
      en: ["User research", "Clickable prototypes", "Design systems"],
      fr: ["Recherche utilisateur", "Prototypes cliquables", "Systèmes de design"],
    },
  },
  {
    id: "marca", icono: "diamante",
    nombre: { es: "Identidad de marca", en: "Brand identity", fr: "Identité de marque" },
    desc: {
      es: "Posicionamiento, identidad visual y sistemas de diseño que te hacen inconfundible.",
      en: "Positioning, visual identity and design systems that make you unmistakable.",
      fr: "Positionnement, identité visuelle et systèmes de design qui vous rendent inimitable.",
    },
    incluye: {
      es: ["Estrategia de marca", "Logotipo e identidad visual", "Manual de marca"],
      en: ["Brand strategy", "Logo and visual identity", "Brand guidelines"],
      fr: ["Stratégie de marque", "Logo et identité visuelle", "Charte graphique"],
    },
  },
  {
    id: "marketing", icono: "megafono",
    nombre: { es: "Marketing digital", en: "Digital marketing", fr: "Marketing digital" },
    desc: {
      es: "Performance, contenido y analítica que convierten atención en crecimiento.",
      en: "Performance, content and analytics that turn attention into growth.",
      fr: "Performance, contenu et analytique qui transforment l’attention en croissance.",
    },
    incluye: {
      es: ["Campañas de performance", "Contenido y redes sociales", "SEO y analítica web"],
      en: ["Performance campaigns", "Content and social media", "SEO and web analytics"],
      fr: ["Campagnes de performance", "Contenu et réseaux sociaux", "SEO et analytique web"],
    },
  },
  {
    id: "datos", icono: "grafica",
    nombre: { es: "Datos y analítica", en: "Data & analytics", fr: "Données et analytique" },
    desc: {
      es: "Dashboards e insights que convierten tus datos en decisiones.",
      en: "Dashboards and insights that turn your data into decisions.",
      fr: "Tableaux de bord et insights qui transforment vos données en décisions.",
    },
    incluye: {
      es: ["Dashboards ejecutivos", "Modelos de datos", "Reportes automatizados"],
      en: ["Executive dashboards", "Data models", "Automated reports"],
      fr: ["Tableaux de bord de direction", "Modèles de données", "Rapports automatisés"],
    },
  },
];

/* ---------- Industrias (orden del documento) ---------- */
export type Sector = "salud" | "finanzas" | "industria" | "consumo" | "publico";
export const SECTORES: Record<Sector, Texto> = {
  salud: { es: "Salud y ciencias", en: "Health & life sciences", fr: "Santé et sciences" },
  finanzas: { es: "Finanzas", en: "Finance", fr: "Finance" },
  industria: { es: "Industria", en: "Industry", fr: "Industrie" },
  consumo: { es: "Consumo y servicios", en: "Consumer & services", fr: "Consommation et services" },
  publico: { es: "Sector público y social", en: "Public & social sector", fr: "Secteur public et social" },
};
export const INDUSTRIAS: { sector: Sector; nombre: Texto }[] = [
  { sector: "salud", nombre: { es: "Salud", en: "Healthcare", fr: "Santé" } },
  { sector: "salud", nombre: { es: "Odontología", en: "Dental", fr: "Dentaire" } },
  { sector: "salud", nombre: { es: "Farma y Ciencias de la Vida", en: "Pharma & Life Sciences", fr: "Pharma et sciences de la vie" } },
  { sector: "finanzas", nombre: { es: "Banca y Servicios Financieros", en: "Banking & Financial Services", fr: "Banque et services financiers" } },
  { sector: "finanzas", nombre: { es: "Seguros", en: "Insurance", fr: "Assurance" } },
  { sector: "consumo", nombre: { es: "Retail y E-commerce", en: "Retail & E-commerce", fr: "Commerce et e-commerce" } },
  { sector: "industria", nombre: { es: "Manufactura", en: "Manufacturing", fr: "Industrie manufacturière" } },
  { sector: "industria", nombre: { es: "Logística y Cadena de Suministro", en: "Logistics & Supply Chain", fr: "Logistique et chaîne d’approvisionnement" } },
  { sector: "industria", nombre: { es: "Energía y Servicios Públicos", en: "Energy & Utilities", fr: "Énergie et services publics" } },
  { sector: "industria", nombre: { es: "Bienes Raíces y Construcción", en: "Real Estate & Construction", fr: "Immobilier et construction" } },
  { sector: "industria", nombre: { es: "Telecomunicaciones", en: "Telecommunications", fr: "Télécommunications" } },
  { sector: "consumo", nombre: { es: "Medios y Entretenimiento", en: "Media & Entertainment", fr: "Médias et divertissement" } },
  { sector: "publico", nombre: { es: "Educación", en: "Education", fr: "Éducation" } },
  { sector: "publico", nombre: { es: "Gobierno y Sector Público", en: "Government & Public Sector", fr: "Gouvernement et secteur public" } },
  { sector: "consumo", nombre: { es: "Viajes y Hospitalidad", en: "Travel & Hospitality", fr: "Voyage et hôtellerie" } },
  { sector: "industria", nombre: { es: "Automotriz", en: "Automotive", fr: "Automobile" } },
  { sector: "industria", nombre: { es: "Agricultura y Alimentos", en: "Agriculture & Food", fr: "Agriculture et agroalimentaire" } },
  { sector: "publico", nombre: { es: "Organizaciones sin fines de lucro", en: "Nonprofit", fr: "Organisations à but non lucratif" } },
  { sector: "consumo", nombre: { es: "Servicios Profesionales", en: "Professional Services", fr: "Services professionnels" } },
  { sector: "consumo", nombre: { es: "Tecnología y SaaS", en: "Technology & SaaS", fr: "Technologie et SaaS" } },
];

/* ---------- Cómo trabajamos ---------- */
export const PASOS: { nombre: Texto; desc: Texto; entregables: Lista }[] = [
  {
    nombre: { es: "Descubrir", en: "Discover", fr: "Découvrir" },
    desc: { es: "Mapeamos tus procesos, datos y objetivos.", en: "We map your processes, data and goals.", fr: "Nous cartographions vos processus, vos données et vos objectifs." },
    entregables: {
      es: ["Mapa de procesos", "Diagnóstico de datos", "Objetivos medibles"],
      en: ["Process map", "Data assessment", "Measurable goals"],
      fr: ["Cartographie des processus", "Diagnostic des données", "Objectifs mesurables"],
    },
  },
  {
    nombre: { es: "Diseñar", en: "Design", fr: "Concevoir" },
    desc: { es: "Investigación UX, UI y prototipos clicables antes de escribir código.", en: "UX research, UI and clickable prototypes before we write code.", fr: "Recherche UX, UI et prototypes cliquables avant d’écrire la moindre ligne de code." },
    entregables: {
      es: ["Journeys de usuario", "Prototipo clicable", "Sistema de diseño"],
      en: ["User journeys", "Clickable prototype", "Design system"],
      fr: ["Parcours utilisateur", "Prototype cliquable", "Système de design"],
    },
  },
  {
    nombre: { es: "Construir y automatizar", en: "Build & automate", fr: "Construire et automatiser" },
    desc: { es: "IA, Salesforce y software a la medida, entregados en ciclos cortos.", en: "AI, Salesforce and custom software, shipped in short cycles.", fr: "IA, Salesforce et logiciels sur mesure, livrés en cycles courts." },
    entregables: {
      es: ["Entregas por ciclos", "Demos en vivo", "Pruebas y despliegue"],
      en: ["Incremental releases", "Live demos", "Testing and deployment"],
      fr: ["Livraisons par cycles", "Démos en direct", "Tests et déploiement"],
    },
  },
  {
    nombre: { es: "Escalar", en: "Scale", fr: "Évoluer" },
    desc: { es: "Nos quedamos para medir, optimizar y crecer contigo.", en: "We stay on to measure, optimize and grow with you.", fr: "Nous restons à vos côtés pour mesurer, optimiser et grandir avec vous." },
    entregables: {
      es: ["Dashboard de resultados", "Optimización continua", "Soporte"],
      en: ["Results dashboard", "Continuous optimization", "Support"],
      fr: ["Tableau de bord des résultats", "Optimisation continue", "Support"],
    },
  },
];

/* ---------- Laboratorio: flujo de automatización ilustrativo ---------- */
export const FLUJO: { icono: string; nombre: Texto; desc: Texto }[] = [
  { icono: "entrada", nombre: { es: "Llega un prospecto", en: "A lead comes in", fr: "Un prospect arrive" }, desc: { es: "Desde la web, WhatsApp o correo", en: "From the website, WhatsApp or email", fr: "Depuis le site, WhatsApp ou e-mail" } },
  { icono: "chispa", nombre: { es: "La IA lo entiende", en: "AI understands it", fr: "L’IA le comprend" }, desc: { es: "Clasifica, resume y prioriza", en: "Classifies, summarizes and prioritizes", fr: "Classe, résume et priorise" } },
  { icono: "nube", nombre: { es: "Salesforce actúa", en: "Salesforce acts", fr: "Salesforce agit" }, desc: { es: "Crea la oportunidad y la asigna", en: "Creates and routes the opportunity", fr: "Crée et attribue l’opportunité" } },
  { icono: "campana", nombre: { es: "Seguimiento automático", en: "Automatic follow-up", fr: "Suivi automatique" }, desc: { es: "Respuestas y recordatorios a tiempo", en: "Timely replies and reminders", fr: "Réponses et rappels au bon moment" } },
  { icono: "grafica", nombre: { es: "Tú decides con datos", en: "You decide with data", fr: "Vous décidez avec des données" }, desc: { es: "Dashboard en tiempo real", en: "Real-time dashboard", fr: "Tableau de bord en temps réel" } },
];

/* ---------- Laboratorio: casos de éxito (pendientes) ---------- */
export const CASOS: { sector: Texto; servicio: Texto }[] = [
  { sector: { es: "Odontología", en: "Dental", fr: "Dentaire" }, servicio: { es: "IA y automatización", en: "AI & automation", fr: "IA et automatisation" } },
  { sector: { es: "Servicios financieros", en: "Financial services", fr: "Services financiers" }, servicio: { es: "Salesforce", en: "Salesforce", fr: "Salesforce" } },
  { sector: { es: "Retail y e-commerce", en: "Retail & e-commerce", fr: "Commerce et e-commerce" }, servicio: { es: "Software y marca", en: "Software & brand", fr: "Logiciel et marque" } },
];

/* ---------- Laboratorio: preguntas frecuentes (van también como FAQPage en JSON-LD) ---------- */
export const FAQ: { p: Texto; r: Texto }[] = [
  {
    p: { es: "¿Trabajan con empresas de cualquier país?", en: "Do you work with companies in any country?", fr: `Travaillez-vous avec des entreprises de tous les pays${NB}?` },
    r: {
      es: "Sí. Trabajamos de forma remota con equipos de distintos países, en español, inglés o francés, y nos adaptamos a tu zona horaria.",
      en: "Yes. We work remotely with teams in different countries, in English, Spanish or French, and we adapt to your time zone.",
      fr: "Oui. Nous travaillons à distance avec des équipes de différents pays, en français, en anglais ou en espagnol, et nous nous adaptons à votre fuseau horaire.",
    },
  },
  {
    p: { es: "¿Necesito tener Salesforce para trabajar con ustedes?", en: "Do I need Salesforce to work with you?", fr: `Faut-il déjà utiliser Salesforce pour travailler avec vous${NB}?` },
    r: {
      es: "No. Si ya lo usas, lo optimizamos e integramos con el resto de tus sistemas; si no, te ayudamos a decidir si es la plataforma correcta o si te conviene otra solución.",
      en: "No. If you already use it, we optimize it and connect it to the rest of your systems; if not, we help you decide whether it is the right platform or another solution fits better.",
      fr: "Non. Si vous l’utilisez déjà, nous l’optimisons et l’intégrons à vos autres systèmes ; sinon, nous vous aidons à décider si c’est la bonne plateforme ou si une autre solution convient mieux.",
    },
  },
  {
    p: { es: "¿Cuánto tarda un proyecto?", en: "How long does a project take?", fr: `Combien de temps dure un projet${NB}?` },
    r: {
      es: "Depende del alcance. Trabajamos en ciclos cortos: desde el primer ciclo ves avances funcionando, no solo documentos.",
      en: "It depends on the scope. We work in short cycles: from the first cycle you see working progress, not just documents.",
      fr: "Cela dépend du périmètre. Nous travaillons en cycles courts : dès le premier cycle, vous voyez des avancées concrètes, pas seulement des documents.",
    },
  },
  {
    p: { es: "¿Qué pasa después de la entrega?", en: "What happens after launch?", fr: `Que se passe-t-il après la livraison${NB}?` },
    r: {
      es: "Nos quedamos para medir, optimizar y crecer contigo: soporte, mejoras continuas y reportes de resultados.",
      en: "We stay on to measure, optimize and grow with you: support, continuous improvements and results reporting.",
      fr: "Nous restons pour mesurer, optimiser et grandir avec vous : support, améliorations continues et suivi des résultats.",
    },
  },
  {
    p: { es: "¿Cómo empezamos?", en: "How do we get started?", fr: `Comment commencer${NB}?` },
    r: {
      es: "Agenda una llamada estratégica. Revisamos tus procesos y objetivos y te proponemos un primer paso concreto.",
      en: "Book a strategy call. We review your processes and goals and propose a concrete first step.",
      fr: "Réservez un appel stratégique. Nous examinons vos processus et vos objectifs et vous proposons une première étape concrète.",
    },
  },
];

/* ---------- Estudio: planes web para clientes ---------- */
export interface Plan { id: string; nombre: Texto; para: Texto; incluye: Lista; destacado?: boolean }
export const PLANES: Plan[] = [
  {
    id: "presencia",
    nombre: { es: "Presencia", en: "Presence", fr: "Présence" },
    para: { es: "Para empresas que necesitan un sitio profesional que se encuentre en Google.", en: "For companies that need a professional website people can find on Google.", fr: "Pour les entreprises qui ont besoin d’un site professionnel visible sur Google." },
    incluye: {
      es: ["Sitio de hasta 5 secciones, diseñado a la medida", "Modo claro, oscuro y alto contraste", "Formulario de contacto y botón de WhatsApp", "SEO técnico y analítica", "Hospedaje, certificado SSL y respaldo diario"],
      en: ["Custom-designed site with up to 5 sections", "Light, dark and high-contrast modes", "Contact form and WhatsApp button", "Technical SEO and analytics", "Hosting, SSL certificate and daily backup"],
      fr: ["Site sur mesure jusqu’à 5 sections", "Modes clair, sombre et contraste élevé", "Formulaire de contact et bouton WhatsApp", "SEO technique et analytique", "Hébergement, certificat SSL et sauvegarde quotidienne"],
    },
  },
  {
    id: "crecimiento", destacado: true,
    nombre: { es: "Crecimiento", en: "Growth", fr: "Croissance" },
    para: { es: "Para empresas que quieren generar prospectos y publicar contenido seguido.", en: "For companies that want to generate leads and publish content often.", fr: "Pour les entreprises qui veulent générer des prospects et publier régulièrement." },
    incluye: {
      es: ["Todo lo de Presencia", "Sitio multipágina con blog", "Hasta 3 idiomas, cada uno con su URL", "Panel para editar contenidos", "Conexión con tu CRM (Salesforce u otro)", "Reporte mensual de resultados"],
      en: ["Everything in Presence", "Multi-page site with blog", "Up to 3 languages, each with its own URL", "Content editing panel", "CRM connection (Salesforce or other)", "Monthly results report"],
      fr: ["Tout le plan Présence", "Site multipage avec blog", "Jusqu’à 3 langues, chacune avec son URL", "Interface d’édition des contenus", "Connexion à votre CRM (Salesforce ou autre)", "Rapport mensuel des résultats"],
    },
  },
  {
    id: "plataforma",
    nombre: { es: "Plataforma", en: "Platform", fr: "Plateforme" },
    para: { es: "Para operaciones que necesitan que el sitio trabaje: vender, agendar y atender.", en: "For operations that need the site to work: sell, book and serve.", fr: "Pour les activités qui ont besoin d’un site qui travaille : vendre, réserver, servir." },
    incluye: {
      es: ["Todo lo de Crecimiento", "Área de clientes con verificación en dos pasos", "Reservas, pagos o cotizador en línea", "Automatizaciones con IA", "Integraciones a la medida por API", "Ambiente de pruebas y soporte prioritario"],
      en: ["Everything in Growth", "Client area with two-step verification", "Online booking, payments or quoting", "AI automations", "Custom API integrations", "Staging environment and priority support"],
      fr: ["Tout le plan Croissance", "Espace client avec vérification en deux étapes", "Réservation, paiement ou devis en ligne", "Automatisations IA", "Intégrations sur mesure par API", "Environnement de test et support prioritaire"],
    },
  },
];

/* ---------- Estudio: extras (contenido con IA y más) ---------- */
export interface Extra { id: string; icono: string; nombre: Texto; desc: Texto; unidad: Texto; ia?: boolean }
export const EXTRAS: Extra[] = [
  {
    id: "videos", icono: "video", ia: true,
    nombre: { es: "Videos generados con IA", en: "AI-generated videos", fr: "Vidéos générées par IA" },
    desc: { es: "Spots, reels y videos explicativos con tu marca, listos para web y redes, en varios idiomas.", en: "Spots, reels and explainer videos with your brand, ready for web and social, in several languages.", fr: "Spots, reels et vidéos explicatives à votre image, prêts pour le web et les réseaux, en plusieurs langues." },
    unidad: { es: "por paquete", en: "per package", fr: "par forfait" },
  },
  {
    id: "avatares", icono: "persona", ia: true,
    nombre: { es: "Presentadores y voces con IA", en: "AI presenters & voices", fr: "Présentateurs et voix IA" },
    desc: { es: "Un presentador virtual y locución natural para capacitación, ventas y atención, en el idioma de cada cliente.", en: "A virtual presenter and natural voice-over for training, sales and support, in each client’s language.", fr: "Un présentateur virtuel et une voix naturelle pour la formation, la vente et le support, dans la langue de chaque client." },
    unidad: { es: "por video", en: "per video", fr: "par vidéo" },
  },
  {
    id: "redes", icono: "megafono",
    nombre: { es: "Manejo de redes sociales", en: "Social media management", fr: "Gestion des réseaux sociaux" },
    desc: { es: "Calendario, diseño, publicación y reporte mensual. Paquetes según el número de publicaciones.", en: "Calendar, design, publishing and monthly report. Packages by number of posts.", fr: "Calendrier, création, publication et rapport mensuel. Forfaits selon le nombre de publications." },
    unidad: { es: "al mes", en: "per month", fr: "par mois" },
  },
  {
    id: "foto", icono: "camara", ia: true,
    nombre: { es: "Fotografía de producto con IA", en: "AI product photography", fr: "Photo produit par IA" },
    desc: { es: "Imágenes de catálogo y escenarios creados a partir de tus productos reales, sin sesión de fotos.", en: "Catalog images and scenes created from your real products, without a photo shoot.", fr: "Images catalogue et mises en scène créées à partir de vos vrais produits, sans séance photo." },
    unidad: { es: "por lote", en: "per batch", fr: "par lot" },
  },
  {
    id: "chatbot", icono: "chat", ia: true,
    nombre: { es: "Asistente con IA y WhatsApp", en: "AI assistant & WhatsApp", fr: "Assistant IA et WhatsApp" },
    desc: { es: "Atiende, califica y agenda las 24 horas, conectado a tu CRM.", en: "Answers, qualifies and books around the clock, connected to your CRM.", fr: "Répond, qualifie et prend rendez-vous 24 h/24, connecté à votre CRM." },
    unidad: { es: "al mes", en: "per month", fr: "par mois" },
  },
  {
    id: "app", icono: "movil",
    nombre: { es: "App móvil", en: "Mobile app", fr: "Application mobile" },
    desc: { es: "Tu sitio convertido en app instalable, con notificaciones y acceso sin conexión.", en: "Your site turned into an installable app, with notifications and offline access.", fr: "Votre site transformé en application installable, avec notifications et accès hors ligne." },
    unidad: { es: "pago único", en: "one-time", fr: "paiement unique" },
  },
  {
    id: "pauta", icono: "objetivo",
    nombre: { es: "Campañas de pauta", en: "Paid campaigns", fr: "Campagnes payantes" },
    desc: { es: "Google y Meta Ads con objetivos claros y reporte de resultados.", en: "Google and Meta Ads with clear goals and results reporting.", fr: "Google et Meta Ads avec des objectifs clairs et un suivi des résultats." },
    unidad: { es: "al mes + inversión", en: "per month + ad spend", fr: "par mois + budget média" },
  },
];

/* ---------- Estudio: muestras de video con IA (pendientes) ---------- */
export const MUESTRAS_VIDEO: { formato: string; tipo: Texto }[] = [
  { formato: "9:16", tipo: { es: "Reel para redes", en: "Social reel", fr: "Reel pour les réseaux" } },
  { formato: "16:9", tipo: { es: "Spot de marca", en: "Brand spot", fr: "Spot de marque" } },
  { formato: "1:1", tipo: { es: "Explicativo con presentador IA", en: "Explainer with AI presenter", fr: "Vidéo explicative avec présentateur IA" } },
];
