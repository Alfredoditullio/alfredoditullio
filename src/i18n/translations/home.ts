import type { Locale } from "../context";
type Dict = Record<string, Record<Locale, string>>;

export const hero: Dict = {
    eyebrow: { en: "Portfolio · 2025", es: "Portfolio · 2025" },
    name1: { en: "Alfredo ", es: "Alfredo " },
    name2: { en: "Di Tullio", es: "Di Tullio" },
    lead: {
        en: "I never learned how to pick just one thing.",
        es: "Nunca aprendí a elegir una sola cosa.",
    },
    tagline: {
        en: "Trained as a dentist in Argentina. Cooked in Michelin-star kitchens across Denmark, Norway, Spain and Australia. Philosophy graduate, tourism technician, author of three books. Today I build software and websites for whoever needs them — from",
        es: "Odontólogo formado en Argentina. Cociné en restaurantes con estrella Michelin en Dinamarca, Noruega, España y Australia. Licenciado en Filosofía, técnico en turismo, autor de tres libros. Hoy construyo software y sitios web para quien los necesite — desde",
    },
    tipAuthor: {
        en: "Inteligencia artificial para odontólogos (2026), Horizontes Infinitos (2025) & En búsqueda del sentido (2023)",
        es: "Inteligencia artificial para odontólogos (2026), Horizontes Infinitos (2025) y En búsqueda del sentido (2023)",
    },
    bylineAuthorPre: { en: "Author of ", es: "Autor de " },
    bylineBook: {
        en: "Inteligencia artificial para odontólogos",
        es: "Inteligencia artificial para odontólogos",
    },
    bylineMid: { en: " · Founder of ", es: " · Fundador de " },
    bylineFounder: { en: "DentalCore", es: "DentalCore" },
    taglineEnd: {
        en: "to a brand-new site for any business — and write about what happens when disciplines collide.",
        es: "hasta un sitio nuevo para cualquier negocio — y escribo sobre lo que pasa cuando las disciplinas chocan.",
    },
    btnProjects: { en: "View projects", es: "Ver proyectos" },
    btnAbout: { en: "About me", es: "Sobre mí" },
    chipDentist: { en: "Dentist", es: "Odontólogo" },
    chipDev: { en: "Full-stack dev", es: "Desarrollador" },
    chipAuthor: { en: "Author · 3 books", es: "Autor · 3 libros" },
    chipPhilosophy: { en: "Philosophy BA", es: "Lic. en Filosofía" },
    chipTourism: { en: "Tourism Technician", es: "Téc. en Turismo" },
    cardName: { en: "Alfredo Di Tullio", es: "Alfredo Di Tullio" },
    cardRole: {
        en: "Dentist · Developer · Writer",
        es: "Odontólogo · Desarrollador · Escritor",
    },
    cardCta: { en: "Get in touch", es: "Contactame" },
};

export const whatIDo: Dict = {
    eyebrow: { en: "What I do", es: "Lo que hago" },
    title: { en: "A multidisciplinary practice", es: "Una práctica multidisciplinaria" },
};

export const featured: Dict = {
    eyebrow: { en: "Featured project", es: "Proyecto destacado" },
    title: { en: "DentalCore", es: "DentalCore" },
    intro: {
        en: "A health information system for dentistry with clinical decision support, in use in 8 Latin American countries: 15 clinical modules, 14 rule-based clinical engines, DentalCore DX imaging, the official WhatsApp API and e-invoicing in every country. Rules for clinical decisions — AI only to read images and to listen.",
        es: "Un sistema de información en salud para odontología con soporte a la decisión clínica, en uso en 8 países de América Latina: 15 módulos clínicos, 14 motores clínicos basados en reglas, imágenes con DentalCore DX, API oficial de WhatsApp y factura electrónica en cada país. Reglas para las decisiones clínicas; IA solo para leer imágenes y escuchar.",
    },
    cardLabel: { en: "In use in 8 countries", es: "En uso en 8 países" },
    cardTitle: { en: "DentalCore", es: "DentalCore" },
    cardText: {
        en: "Odontogram and periodontal chart, 13 specialties, CBCT and AI-assisted X-ray reading the dentist confirms, scheduling with automatic WhatsApp messages, included video consultations, and invoicing from ARCA to CFDI 4.0.",
        es: "Odontograma y periodontograma, 13 especialidades, tomografía y lectura de placas asistida por IA que confirma el odontólogo, agenda con mensajes automáticos por WhatsApp, videoconsultas incluidas y facturación de ARCA a CFDI 4.0.",
    },
    readMore: { en: "Read more", es: "Leer más" },
    btnVisit: { en: "Visit dentalcore.app", es: "Visitar dentalcore.app" },
    btnPaper: { en: "Read the published research", es: "Leer la investigación publicada" },
    researchLabel: { en: "Published research", es: "Investigación publicada" },
    researchTitle: {
        en: "DentalCore: Design and Implementation of a Rule-Based Clinical Decision Support System (CDSS) for Primary-Care Dentistry in Latin America",
        es: "DentalCore: Design and Implementation of a Rule-Based Clinical Decision Support System (CDSS) for Primary-Care Dentistry in Latin America",
    },
    researchMeta: {
        en: "Alfredo Di Tullio · 2026 · DOI 10.5281/zenodo.20821942 · CC BY 4.0",
        es: "Alfredo Di Tullio · 2026 · DOI 10.5281/zenodo.20821942 · CC BY 4.0",
    },
};

export const press: Dict = {
    eyebrow: { en: "As featured in", es: "En los medios" },
    title: { en: "In the press", es: "Prensa" },
    veuName: { en: "Veu Catalana", es: "Veu Catalana" },
    veuQuote: {
        en: '"Horizontes Infinitos: philosophy, travel and reflection in Alfredo Di Tullio\'s new work."',
        es: '"Horizontes Infinitos: filosofía, viajes y reflexión en la nueva obra de Alfredo Di Tullio."',
    },
    veuCta: { en: "Read review", es: "Leer reseña" },
    lnName: { en: "La Nación", es: "La Nación" },
    lnQuote: {
        en: '"Argentina felt incomplete — I found what I was looking for on the other side of the world."',
        es: '"En Argentina algo le faltaba — halló el destino que buscaba en el mundo."',
    },
    lnCta: { en: "Read article", es: "Leer artículo" },
    lnplusName: { en: "LN+ TV", es: "LN+ TV" },
    lnplusQuote: {
        en: '"Argentinos en el mundo: visiting Bodø in northern Norway."',
        es: '"Argentinos en el mundo: visitamos Bodø, en el norte de Noruega."',
    },
    lnplusCta: { en: "Watch interview", es: "Ver entrevista" },
};
