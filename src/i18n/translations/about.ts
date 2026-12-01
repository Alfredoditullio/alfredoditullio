import type { Locale } from "../context";
type Dict = Record<string, Record<Locale, string>>;

export const aboutHero: Dict = {
    eyebrow: { en: "About", es: "Sobre mí" },
    title1: { en: "A curious mind at the ", es: "Una mente curiosa en la " },
    title2: { en: "intersection of fields", es: "intersección de disciplinas" },
    intro: {
        en: "I'm a dentist, developer and writer from La Plata, Argentina, currently based in Melbourne, Australia. I trained as a dentist at the National University of La Plata, hold a B.A. in Philosophy from Universidad TECH and a University Technician degree in Tourism from UNTREF. My journey also took me through Michelin-star kitchens across Denmark, Norway, Spain and Australia. I believe the most interesting work happens where disciplines meet.",
        es: "Soy odontólogo, desarrollador y escritor de La Plata, Argentina, actualmente viviendo en Melbourne, Australia. Me formé como odontólogo en la Universidad Nacional de La Plata, soy Licenciado en Filosofía por la Universidad TECH y Técnico Universitario en Turismo por la UNTREF. Mi camino también me llevó por cocinas con estrella Michelin en Dinamarca, Noruega, España y Australia. Creo que el trabajo más interesante pasa donde las disciplinas se cruzan.",
    },
};

export const aboutAuthority: Dict = {
    cred: {
        en: "I'm a licensed dentist (M.N. 40.973) currently completing a Master's in Artificial Intelligence applied to Dentistry. My research on clinical decision support and on AI literacy in dental education is published and openly available:",
        es: "Soy odontólogo matriculado (M.N. 40.973), actualmente cursando una Maestría en Inteligencia Artificial aplicada a la Odontología. Mi investigación sobre apoyo a la decisión clínica y sobre alfabetización en IA en la educación odontológica está publicada y disponible en abierto:",
    },
    membershipsLabel: {
        en: "Memberships",
        es: "Membresías",
    },
    trainingLabel: {
        en: "Continuing education in AI for health",
        es: "Formación continua en IA para la salud",
    },
    sloiaRole: {
        en: "Founding member and representative for Argentina — ",
        es: "Miembro fundador y representante de Argentina — ",
    },
    sloia: {
        en: "Sociedad Latinoamericana de Odontología e Inteligencia Artificial (SLOIA)",
        es: "Sociedad Latinoamericana de Odontología e Inteligencia Artificial (SLOIA)",
    },
    saio: {
        en: "Sociedad Argentina de Investigación Odontológica (SAIO)",
        es: "Sociedad Argentina de Investigación Odontológica (SAIO)",
    },
    aaaid: {
        en: "American Academy of Artificial Intelligence in Dentistry (AAAI-D)",
        es: "Academia Americana de Inteligencia Artificial en Odontología (AAAI-D)",
    },
    rcaaFull: {
        en: "Red de Científicos Argentinos en Australia (RCAAus)",
        es: "Red de Científicos Argentinos en Australia (RCAAus)",
    },
    stanford: {
        en: "AI in Health · Stanford Online",
        es: "IA en Salud · Stanford Online",
    },
    hopkins: {
        en: "AI in Health · Johns Hopkins University (online)",
        es: "IA en Salud · Johns Hopkins University (online)",
    },
    researchLabel: { en: "Published research", es: "Investigación publicada" },
    paper2Title: {
        en: "¿Debe un odontólogo comprender cómo funciona la inteligencia artificial? Desafíos para la alfabetización en IA en la educación odontológica",
        es: "¿Debe un odontólogo comprender cómo funciona la inteligencia artificial? Desafíos para la alfabetización en IA en la educación odontológica",
    },
    paper2Meta: {
        en: "Alfredo Di Tullio · 2026 · DOI 10.5281/zenodo.23835950 · CC BY 4.0",
        es: "Alfredo Di Tullio · 2026 · DOI 10.5281/zenodo.23835950 · CC BY 4.0",
    },
    researchTitle: {
        en: "DentalCore: Design and Implementation of a Rule-Based Clinical Decision Support System (CDSS) for Primary-Care Dentistry in Latin America",
        es: "DentalCore: Design and Implementation of a Rule-Based Clinical Decision Support System (CDSS) for Primary-Care Dentistry in Latin America",
    },
    researchMeta: {
        en: "Alfredo Di Tullio · 2026 · DOI 10.5281/zenodo.20821942 · CC BY 4.0",
        es: "Alfredo Di Tullio · 2026 · DOI 10.5281/zenodo.20821942 · CC BY 4.0",
    },
};

export const aboutByline: Dict = {
    authorPre: { en: "I'm the author of ", es: "Soy autor de " },
    book: {
        en: "Inteligencia artificial para odontólogos",
        es: "Inteligencia artificial para odontólogos",
    },
    authorPost: {
        en: " (2026) — a guide to AI in the dental clinic — as well as Horizontes Infinitos (2025) and En búsqueda del sentido (2023). And I'm the founder of ",
        es: " (2026) — una guía sobre la IA en el consultorio —, además de Horizontes Infinitos (2025) y En búsqueda del sentido (2023). Y soy el fundador de ",
    },
    founder: { en: "DentalCore", es: "DentalCore" },
    founderPost: {
        en: ", clinical software for dental practices.",
        es: ", el software clínico para consultorios odontológicos.",
    },
};

export const aboutEducation: Dict = {
    eyebrow: { en: "Education", es: "Formación" },
};

export const aboutExperience: Dict = {
    eyebrow: { en: "Experience", es: "Experiencia" },
};

export const aboutOtc: Dict = {
    eyebrow: { en: "Off the clock", es: "Fuera del trabajo" },
    title: { en: "Beyond the CV", es: "Más allá del CV" },
};

export const aboutMeta: Dict = {
    age: { en: "Age", es: "Edad" },
    basedIn: { en: "Based in", es: "Ubicación" },
    email: { en: "Email", es: "Email" },
    languages: { en: "Languages", es: "Idiomas" },
    findMe: { en: "Find me on", es: "Encontrame en" },
};

export const educationItems: {
    year: string;
    title: Record<Locale, string>;
    org: string;
}[] = [
    { year: "2024", title: { en: "Full Stack Web Development", es: "Desarrollo Web Full Stack" }, org: "Universidad Nacional de Córdoba" },
    { year: "2024", title: { en: "University Technician in Tourism", es: "Técnico Universitario en Turismo" }, org: "Universidad Nacional de Tres de Febrero" },
    { year: "2023", title: { en: "B.A. in Philosophy", es: "Licenciado en Filosofía" }, org: "Universidad TECH" },
    { year: "2018", title: { en: "International Chef Diploma", es: "Diploma de Chef Internacional" }, org: "IGA, La Plata" },
    { year: "2017", title: { en: "Dentist (Odontólogo)", es: "Odontólogo" }, org: "Universidad Nacional de La Plata" },
];

export const experienceItems: {
    year: string;
    title: Record<Locale, string>;
    org: Record<Locale, string>;
}[] = [
    { year: "2024 – present", title: { en: "Web Designer & Developer", es: "Diseñador Web & Desarrollador" }, org: { en: "Independent — clinics and small businesses", es: "Independiente — clínicas y pequeños negocios" } },
    { year: "2024 – present", title: { en: "Marketing & Sales Funnels Consultant", es: "Consultor de Marketing y Embudos de Venta" }, org: { en: "Independent — strategy, copy and conversion", es: "Independiente — estrategia, copy y conversión" } },
    { year: "2018 – 2024", title: { en: "Chef", es: "Chef" }, org: { en: "Denmark · Norway · Spain · Australia — Michelin-star experience", es: "Dinamarca · Noruega · España · Australia — experiencia Michelin" } },
    { year: "2018 – 2020", title: { en: "General Dentist", es: "Odontólogo General" }, org: { en: "Argentina", es: "Argentina" } },
    { year: "2017 – 2020", title: { en: "Physiology Lecturer", es: "Docente de Fisiología" }, org: { en: "Universidad Nacional de La Plata", es: "Universidad Nacional de La Plata" } },
];

export const otcItems: {
    icon: string;
    title: Record<Locale, string>;
    text: Record<Locale, string>;
}[] = [
    { icon: "fa-solid fa-mountain-sun", title: { en: "Trekking", es: "Trekking" }, text: { en: "Made it to Everest Base Camp in 2023. Type 2 fun at its finest.", es: "Llegué al Campamento Base del Everest en 2023. Diversión tipo 2 en su máxima expresión." } },
    { icon: "fa-solid fa-guitar", title: { en: "Music", es: "Música" }, text: { en: "Self-taught guitar player. Also dabble in piano, bass and drums.", es: "Guitarrista autodidacta. También toco un poco de piano, bajo y batería." } },
    { icon: "fa-solid fa-tennis-ball", title: { en: "Tennis", es: "Tenis" }, text: { en: "Lifelong love. Casual player, competitive spirit.", es: "Un amor de toda la vida. Jugador casual, espíritu competitivo." } },
    { icon: "fa-solid fa-language", title: { en: "Languages", es: "Idiomas" }, text: { en: "ES · EN · FR · PT — currently learning Greek.", es: "ES · EN · FR · PT — actualmente aprendiendo griego." } },
    { icon: "fa-solid fa-paw", title: { en: "Dogs", es: "Perros" }, text: { en: "Pepperina, my Cocker Spaniel, runs the house. Unconditional team dog.", es: "Pepperina, mi Cocker Spaniel, manda en la casa. Equipo perros incondicional." } },
    { icon: "fa-solid fa-earth-americas", title: { en: "Travel", es: "Viajes" }, text: { en: "Lived in 5 countries so far. Always planning the next move.", es: "Viví en 5 países hasta ahora. Siempre planeando el próximo destino." } },
];

export const aboutPress: Dict = {
    eyebrow: { en: "Press", es: "Prensa" },
    lnLabel: { en: "La Nación · 2024", es: "La Nación · 2024" },
    lnTitle: {
        en: '"Argentina felt incomplete — I found what I was looking for on the other side of the world."',
        es: '"En Argentina algo le faltaba — halló el destino que buscaba en el mundo."',
    },
    lnText: {
        en: "A feature about my move from Argentina to Australia and what it taught me about time, work and meaning.",
        es: "Una nota sobre mi mudanza de Argentina a Australia y lo que me enseñó sobre el tiempo, el trabajo y el sentido.",
    },
    lnCta: { en: "Read the article", es: "Leer el artículo" },
};
