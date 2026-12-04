/* ============================================================
   TEXTOS DE INTERFAZ · ES / EN / FR
   Las claves se usan con t("clave") desde useT(idioma).
   ============================================================ */
import { tr, type Idioma, type Texto } from "./idiomas";

const NB = " ";

export const UI = {
  /* SEO */
  "seo.titulo": {
    es: "DCLab · Consultoría tecnológica: IA, Salesforce, software y diseño",
    en: "DCLab · Technology consulting: AI, Salesforce, software & design",
    fr: "DCLab · Conseil technologique : IA, Salesforce, logiciel et design",
  },
  "seo.descripcion": {
    es: "Firma de consultoría tecnológica integral. Automatizamos procesos con IA y Salesforce, construimos productos digitales y hacemos crecer marcas en todo el mundo.",
    en: "Full-service technology consulting firm. We automate processes with AI and Salesforce, build digital products and grow brands around the world.",
    fr: "Cabinet de conseil technologique intégré. Nous automatisons les processus avec l’IA et Salesforce, créons des produits numériques et faisons grandir les marques dans le monde entier.",
  },

  /* Navegación y controles */
  "nav.principal": { es: "Principal", en: "Main", fr: "Principale" },
  "nav.servicios": { es: "Servicios", en: "Services", fr: "Services" },
  "nav.industrias": { es: "Industrias", en: "Industries", fr: "Secteurs" },
  "nav.porque": { es: "Por qué DCLab", en: "Why DCLab", fr: "Pourquoi DCLab" },
  "nav.planes": { es: "Planes", en: "Plans", fr: "Offres" },
  "nav.ia": { es: "Contenido con IA", en: "AI content", fr: "Contenu IA" },
  "nav.casos": { es: "Casos", en: "Cases", fr: "Études de cas" },
  "nav.contacto": { es: "Contacto", en: "Contact", fr: "Contact" },
  "nav.menu": { es: "Menú", en: "Menu", fr: "Menu" },
  "nav.cerrar": { es: "Cerrar menú", en: "Close menu", fr: "Fermer le menu" },
  "nav.inicio": { es: "DC.Lab, inicio", en: "DC.Lab, home", fr: "DC.Lab, accueil" },
  "ui.saltar": { es: "Saltar al contenido", en: "Skip to content", fr: "Aller au contenu" },
  "ui.idioma": { es: "Idioma", en: "Language", fr: "Langue" },
  "ui.modo": { es: "Apariencia", en: "Appearance", fr: "Apparence" },
  "ui.modo.claro": { es: "Modo claro", en: "Light mode", fr: "Mode clair" },
  "ui.modo.oscuro": { es: "Modo oscuro", en: "Dark mode", fr: "Mode sombre" },
  "ui.modo.contraste": { es: "Alto contraste", en: "High contrast", fr: "Contraste élevé" },
  "ui.pausa": { es: "Pausar animación", en: "Pause animation", fr: "Mettre l’animation en pause" },
  "ui.pendiente": { es: "Dato pendiente", en: "Pending information", fr: "Information à compléter" },
  "ui.nueva": { es: "(se abre en otra pestaña)", en: "(opens in a new tab)", fr: "(s’ouvre dans un nouvel onglet)" },

  /* Llamadas a la acción */
  "cta.llamada": { es: "Agenda una llamada", en: "Book a call", fr: "Réserver un appel" },
  "cta.estrategica": { es: "Agenda una llamada estratégica", en: "Book a strategy call", fr: "Réserver un appel stratégique" },
  "cta.servicios": { es: "Explora los servicios", en: "Explore services", fr: "Découvrir les services" },
  "cta.escribenos": { es: "Escríbenos", en: "Email us", fr: "Écrivez-nous" },

  /* Héroe */
  "hero.eyebrow": { es: "Consultoría tecnológica global", en: "Global technology consulting", fr: "Conseil technologique international" },
  "hero.titulo": { es: "Tecnología que impulsa tu negocio", en: "Technology that moves your business forward", fr: "La technologie qui fait avancer votre entreprise" },
  "hero.texto": {
    es: "DCLab es una firma de consultoría tecnológica integral. Automatizamos procesos con IA y Salesforce, construimos productos digitales y hacemos crecer marcas, con proyectos en todo el mundo.",
    en: "DCLab is a full-service consulting firm. We automate processes with AI and Salesforce, build digital products and grow brands, with projects delivered around the world.",
    fr: "DCLab est un cabinet de conseil technologique intégré. Nous automatisons les processus avec l’IA et Salesforce, créons des produits numériques et faisons grandir les marques, avec des projets dans le monde entier.",
  },
  "hero.tarjeta": { es: "Un solo aliado, de principio a fin", en: "One partner, end to end", fr: "Un seul partenaire, de bout en bout" },

  /* Servicios */
  "serv.eyebrow": { es: "Servicios", en: "Services", fr: "Services" },
  "serv.titulo": { es: "Estrategia, UX/UI, ingeniería y crecimiento. Un solo equipo.", en: "Strategy, UX/UI, engineering and growth. One team.", fr: "Stratégie, UX/UI, ingénierie et croissance. Une seule équipe." },
  "serv.incluye": { es: "Incluye", en: "Includes", fr: "Comprend" },

  /* Industrias */
  "ind.eyebrow": { es: "Industrias y alcance", en: "Industries & reach", fr: "Secteurs et portée" },
  "ind.titulo": { es: "Todas las industrias. Todos los continentes.", en: "Every industry. Every continent.", fr: "Tous les secteurs. Tous les continents." },
  "ind.texto": {
    es: "Empezamos en tecnología para salud y odontología, donde la precisión no se negocia. Hoy llevamos ese mismo estándar a organizaciones de todos los sectores, en",
    en: "We started in healthcare and dental technology, where precision is non-negotiable. Today we bring that same standard to organizations in every sector, across",
    fr: "Nous avons commencé dans les technologies de la santé et du dentaire, où la précision ne se négocie pas. Aujourd’hui, nous appliquons cette même exigence à des organisations de tous les secteurs, en",
  },
  "ind.mas": { es: "Y muchas más", en: "And many more", fr: "Et bien d’autres" },
  "ind.todas": { es: "Todas", en: "All", fr: "Tous" },
  "ind.filtrar": { es: "Filtrar industrias por sector", en: "Filter industries by sector", fr: "Filtrer les secteurs" },
  "ind.mostrando": { es: "industrias", en: "industries", fr: "secteurs" },

  /* Cómo trabajamos */
  "proc.eyebrow": { es: "Cómo trabajamos", en: "How we work", fr: "Notre méthode" },
  "proc.titulo": { es: "Los detalles cuentan. La velocidad también.", en: "Details count. So does speed.", fr: "Les détails comptent. La vitesse aussi." },
  "proc.entregables": { es: "Entregables", en: "Deliverables", fr: "Livrables" },

  /* Cierre */
  "cierre.titulo": { es: "¿Listo para automatizar, construir o crecer?", en: "Ready to automate, build or grow?", fr: `Prêt à automatiser, construire ou grandir${NB}?` },
  "cierre.hablemos": { es: "Hablemos", en: "Let’s talk", fr: "Parlons-en" },

  /* Laboratorio */
  "lab.cifras": { es: "DCLab en números", en: "DCLab in numbers", fr: "DCLab en chiffres" },
  "lab.cifra.servicios": { es: "servicios bajo un mismo equipo", en: "services under one team", fr: "services, une seule équipe" },
  "lab.cifra.industrias": { es: "industrias atendidas", en: "industries served", fr: "secteurs accompagnés" },
  "lab.cifra.proyectos": { es: "proyectos entregados", en: "projects delivered", fr: "projets livrés" },
  "lab.cifra.paises": { es: "países con clientes", en: "countries with clients", fr: "pays clients" },
  "lab.flujo.eyebrow": { es: "Automatización en acción", en: "Automation in action", fr: "L’automatisation en action" },
  "lab.flujo.titulo": { es: "Del primer mensaje a la decisión, sin trabajo manual.", en: "From first message to decision, with no manual work.", fr: `Du premier message à la décision, sans travail manuel.` },
  "lab.flujo.nota": { es: "Ejemplo ilustrativo de un flujo con IA y Salesforce.", en: "Illustrative example of an AI and Salesforce workflow.", fr: "Exemple illustratif d’un flux avec IA et Salesforce." },
  "lab.casos.eyebrow": { es: "Casos de éxito", en: "Case studies", fr: "Études de cas" },
  "lab.casos.titulo": { es: "Resultados que se pueden medir.", en: "Results you can measure.", fr: "Des résultats mesurables." },
  "lab.casos.reto": { es: "Reto", en: "Challenge", fr: "Défi" },
  "lab.casos.resultado": { es: "Resultado", en: "Result", fr: "Résultat" },
  "lab.casos.pendiente": { es: "[CASO DE ÉXITO]", en: "[CASE STUDY]", fr: "[ÉTUDE DE CAS]" },
  "lab.casos.metrica": { es: "[MÉTRICA]", en: "[METRIC]", fr: "[INDICATEUR]" },
  "lab.testimonio": { es: "[TESTIMONIO DE UN CLIENTE]", en: "[CLIENT TESTIMONIAL]", fr: "[TÉMOIGNAGE CLIENT]" },
  "lab.testimonio.autor": { es: "[NOMBRE, CARGO, EMPRESA]", en: "[NAME, ROLE, COMPANY]", fr: "[NOM, FONCTION, ENTREPRISE]" },
  "lab.faq.eyebrow": { es: "Preguntas frecuentes", en: "FAQ", fr: "Questions fréquentes" },
  "lab.faq.titulo": { es: "Lo que suelen preguntarnos.", en: "What people usually ask us.", fr: "Ce que l’on nous demande souvent." },
  "lab.form.titulo": { es: "Cuéntanos qué quieres lograr.", en: "Tell us what you want to achieve.", fr: "Dites-nous ce que vous voulez accomplir." },
  "lab.form.texto": { es: "Respondemos con un primer paso concreto, no con un folleto.", en: "We reply with a concrete first step, not a brochure.", fr: "Nous répondons avec une première étape concrète, pas une brochure." },
  "form.nombre": { es: "Nombre", en: "Name", fr: "Nom" },
  "form.correo": { es: "Correo de trabajo", en: "Work email", fr: "E-mail professionnel" },
  "form.empresa": { es: "Empresa", en: "Company", fr: "Entreprise" },
  "form.interes": { es: "¿Qué te interesa?", en: "What are you interested in?", fr: `Qu’est-ce qui vous intéresse${NB}?` },
  "form.mensaje": { es: "Mensaje", en: "Message", fr: "Message" },
  "form.opcional": { es: "opcional", en: "optional", fr: "facultatif" },
  "form.enviar": { es: "Enviar", en: "Send", fr: "Envoyer" },
  "form.ok": {
    es: "¡Gracias! En el sitio final este mensaje llega a su correo y a su CRM.",
    en: "Thank you! On the live site this message goes to your inbox and CRM.",
    fr: "Merci ! Sur le site final, ce message arrive dans votre boîte mail et votre CRM.",
  },
  "form.error": { es: "Revisa los campos marcados.", en: "Please check the highlighted fields.", fr: "Veuillez vérifier les champs signalés." },
  "form.requerido": { es: "Este campo es obligatorio.", en: "This field is required.", fr: "Ce champ est obligatoire." },
  "form.correo.invalido": { es: "Escribe un correo válido, por ejemplo nombre@empresa.com.", en: "Enter a valid email, e.g. name@company.com.", fr: "Saisissez un e-mail valide, par exemple nom@entreprise.com." },

  /* Estudio */
  "est.planes.eyebrow": { es: "Planes web", en: "Website plans", fr: "Offres web" },
  "est.planes.titulo": { es: "Un sitio que trabaja tanto como tu equipo.", en: "A website that works as hard as your team.", fr: "Un site qui travaille autant que votre équipe." },
  "est.planes.texto": {
    es: "Tres planes para empresas que quieren un sitio rápido, accesible y bien posicionado. Como este.",
    en: "Three plans for companies that want a fast, accessible, well-ranked website. Like this one.",
    fr: "Trois offres pour les entreprises qui veulent un site rapide, accessible et bien référencé. Comme celui-ci.",
  },
  "est.recomendado": { es: "Recomendado", en: "Recommended", fr: "Recommandé" },
  "est.inicial": { es: "Pago inicial", en: "Setup", fr: "Mise en place" },
  "est.mensual": { es: "Mensual", en: "Monthly", fr: "Mensuel" },
  "est.porcotizar": { es: "[PRECIO]", en: "[PRICE]", fr: "[PRIX]" },
  "est.elegir": { es: "Elegir", en: "Choose", fr: "Choisir" },
  "est.ia.eyebrow": { es: "Contenido con IA y más", en: "AI content & more", fr: "Contenu IA et plus" },
  "est.ia.titulo": { es: "Súmale contenido que no se detiene.", en: "Add content that never stops.", fr: "Ajoutez du contenu qui ne s’arrête jamais." },
  "est.ia.texto": {
    es: "Videos, imágenes, redes y asistentes hechos con IA y supervisados por personas, con tu marca en cada detalle.",
    en: "Videos, images, social media and assistants made with AI and reviewed by people, with your brand in every detail.",
    fr: "Vidéos, images, réseaux sociaux et assistants créés avec l’IA et validés par des humains, avec votre marque dans chaque détail.",
  },
  "est.ia.etiqueta": { es: "Con IA", en: "With AI", fr: "Avec IA" },
  "est.muestras": { es: "Así se ven los videos con IA", en: "What AI videos look like", fr: "À quoi ressemblent les vidéos IA" },
  "est.muestra.pendiente": { es: "Video de muestra pendiente", en: "Sample video pending", fr: "Vidéo d’exemple à venir" },
  "est.muestra.ver": { es: "Ver muestra", en: "Watch sample", fr: "Voir l’exemple" },
  "est.cot.eyebrow": { es: "Arma tu paquete", en: "Build your package", fr: "Composez votre offre" },
  "est.cot.titulo": { es: "Elige un plan y suma lo que necesites.", en: "Pick a plan and add what you need.", fr: "Choisissez une offre et ajoutez ce qu’il vous faut." },
  "est.cot.plan": { es: "Plan", en: "Plan", fr: "Offre" },
  "est.cot.extras": { es: "Extras", en: "Add-ons", fr: "Options" },
  "est.cot.resumen": { es: "Tu paquete", en: "Your package", fr: "Votre offre" },
  "est.cot.total.inicial": { es: "Inversión inicial", en: "Setup total", fr: "Total mise en place" },
  "est.cot.total.mensual": { es: "Mensualidad", en: "Monthly total", fr: "Total mensuel" },
  "est.cot.nota": { es: "Precios antes de impuestos. Te confirmamos la cotización final en la llamada.", en: "Prices before taxes. We confirm the final quote on the call.", fr: "Prix hors taxes. Nous confirmons le devis final lors de l’appel." },
  "est.cot.solicitar": { es: "Solicitar esta cotización", en: "Request this quote", fr: "Demander ce devis" },
  "est.cot.porcotizar": { es: "por cotizar", en: "to be quoted", fr: "sur devis" },
} satisfies Record<string, Texto>;

export type ClaveUI = keyof typeof UI;

export const useT = (l: Idioma) => (k: ClaveUI) => tr(UI[k], l);
