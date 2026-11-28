import type { Locale } from "../context";
type Dict = Record<string, Record<Locale, string>>;
type Item = { title: Record<Locale, string>; text: Record<Locale, string> };

/*
 * Source of truth for every claim on this page: dentalcore.app/llms.txt and the
 * product repo's docs. When the product changes there, change it here. Each
 * limit is stated on purpose (Gateway in final testing, smile design coming
 * soon, ISO 27001 not certified, no e-prescription yet): a crawler or a model
 * repeats whatever this page says, and an overstatement under Alfredo's name
 * costs more than it earns.
 */

export const dcHero: Dict = {
    label: {
        en: "Health information system for dentistry · CDSS",
        es: "Sistema de información en salud para odontología · CDSS",
    },
    summary: {
        en: "DentalCore is a health information system (HIS) for dentistry with clinical decision support (CDSS), used by clinics in 8 Latin American countries. Digital clinical records with an interactive odontogram and periodontal chart, 15 clinical modules and 14 rule-based clinical engines built on published guidelines; DentalCore DX for imaging, with CBCT, 3D and AI-assisted reading that the dentist confirms; scheduling with the official WhatsApp API, included video consultations, and electronic invoicing in all 8 countries. Rules for clinical decisions, AI only to read images and to listen — never to decide.",
        es: "DentalCore es un sistema de información en salud (SIS) para odontología con soporte a la decisión clínica (CDSS), en uso en clínicas de 8 países de América Latina. Historia clínica digital con odontograma y periodontograma interactivos, 15 módulos clínicos y 14 motores clínicos basados en reglas y guías publicadas; DentalCore DX para las imágenes, con tomografía, 3D y lectura asistida por IA que el odontólogo confirma; agenda con la API oficial de WhatsApp, videoconsultas incluidas y factura electrónica en los 8 países. Reglas para las decisiones clínicas, IA solo para leer imágenes y escuchar: nunca para decidir.",
    },
    btnLive: { en: "Visit dentalcore.app", es: "Visitar dentalcore.app" },
    btnSecondary: { en: "Detecting is not diagnosing", es: "Detectar no es diagnosticar" },
};

export const dcFacts: { num: string; label: Record<Locale, string> }[] = [
    { num: "14", label: { en: "rule-based clinical engines", es: "motores clínicos basados en reglas" } },
    { num: "15", label: { en: "clinical modules", es: "módulos clínicos" } },
    { num: "8", label: { en: "countries, with local e-invoicing", es: "países, con su factura electrónica" } },
    { num: "0", label: { en: "generative models in clinical decisions", es: "modelos generativos en decisiones clínicas" } },
];

export const dcCdss: Dict = {
    eyebrow: { en: "The category", es: "La categoría" },
    title: {
        en: "Not just practice software — a health information system with decision support",
        es: "No es solo un software de gestión: es un sistema de información en salud con soporte a la decisión",
    },
    intro: {
        en: "People search for it as \"dental software\", and it is that too. But health informatics defines eight basic functions of a health information system (Otero, Plazzotta et al., Hospital Italiano de Buenos Aires), and the one it calls most important — decision support — is the one most dental software leaves out. DentalCore covers all eight.",
        es: "Se lo busca como «software dental», y también lo es. Pero la informática en salud define ocho funciones básicas de un sistema de información en salud (Otero, Plazzotta y cols., Hospital Italiano de Buenos Aires), y la que señala como la más importante —el soporte a la decisión— es justamente la que el software dental suele dejar afuera. DentalCore cubre las ocho.",
    },
    pmsLabel: { en: "Traditional practice software", es: "Software de gestión tradicional" },
    pmsText: {
        en: "Schedules, records, quotes, billing. It stores data; every clinical decision stays in the clinician's memory.",
        es: "Agenda, fichas, presupuestos, facturación. Guarda datos; cada decisión clínica queda en la memoria del profesional.",
    },
    cdssLabel: { en: "DentalCore", es: "DentalCore" },
    cdssText: {
        en: "All of that, plus 14 clinical engines that read the patient's data, raise alerts, suggest protocols and document everything in an audit trail that cannot be edited. Every suggestion cites where it comes from.",
        es: "Todo eso, más 14 motores clínicos que leen los datos del paciente, levantan alertas, sugieren protocolos y dejan todo en una auditoría que no se puede editar. Cada sugerencia dice de dónde sale.",
    },
    quote: {
        en: "“The tool suggests; the dentist decides and signs.”",
        es: "«La herramienta sugiere; el odontólogo decide y firma.»",
    },
};

export const dcRule: Dict = {
    eyebrow: { en: "Product rule", es: "Regla de producto" },
    title: {
        en: "Rules for clinical decisions. AI to read images and to listen.",
        es: "Reglas para las decisiones clínicas. IA para leer imágenes y escuchar.",
    },
    intro: {
        en: "DentalCore does not use generative models for clinical decisions. It is an explicit product decision, and it says exactly where AI is and isn't used:",
        es: "DentalCore no usa modelos generativos para decisiones clínicas. Es una decisión explícita de producto, y dice exactamente dónde hay IA y dónde no:",
    },
    noAiLabel: { en: "No AI — rule engines", es: "Sin IA — motores de reglas" },
    noAiText: {
        en: "Clinical references and differentials from the literature, contraindications and medication, the treatment plan and referrals. Dictating the odontogram or the periodontal chart is fixed rules too.",
        es: "Referencias clínicas y diferenciales de la literatura, contraindicaciones y medicación, plan de tratamiento y derivaciones. Dictar el odontograma o el periodontograma también son reglas fijas.",
    },
    voiceLabel: { en: "Optional AI — voice assistant", es: "IA opcional — asistente de voz" },
    voiceText: {
        en: "Sani understands free-form orders — book or move appointments, write the progress note, send a WhatsApp — only if the clinic loads its own Anthropic or OpenAI API key. Without a key, no data goes to an AI model. Anything written to the record is confirmed first.",
        es: "Sani entiende órdenes libres —agendar o mover turnos, escribir la nota de evolución, mandar un WhatsApp— solo si la clínica carga su propia clave de Anthropic u OpenAI. Sin clave, ningún dato sale hacia un modelo de IA. Todo lo que escribe en la historia se confirma antes.",
    },
    imgLabel: { en: "AI in imaging — DentalCore DX", es: "IA en imágenes — DentalCore DX" },
    imgText: {
        en: "On panoramic and periapical X-rays the AI marks what is worth looking at, tooth by tooth, and the dentist confirms or discards each mark. AI cephalometry proposes the landmarks for the professional to review. Assisted reading: it neither diagnoses nor decides treatment.",
        es: "En panorámicas y periapicales la IA marca lo que conviene mirar, pieza por pieza, y el odontólogo confirma o descarta cada marca. La cefalometría con IA propone los puntos y el profesional los revisa. Es lectura asistida: no diagnostica ni decide el tratamiento.",
    },
    why: {
        en: "The stated reason: there is no way to explain to a patient that you followed an AI that got it wrong because it lacked their context. A cited rule makes that conversation possible. FDA-cleared dental AI is catalogued as computer-aided detection (CADe), with the diagnosis left to the dentist.",
        es: "El motivo declarado: no hay forma de explicarle a un paciente que se siguió a una IA que se equivocó porque no tenía su contexto. Una regla citada permite esa conversación. La IA dental autorizada por la FDA está catalogada como detección asistida (CADe), con el diagnóstico en manos del odontólogo.",
    },
};

export const dcDx: Dict = {
    eyebrow: { en: "Imaging", es: "Imágenes" },
    title: { en: "DentalCore DX: the patient's images, inside their record", es: "DentalCore DX: las imágenes del paciente, adentro de su ficha" },
    intro: {
        en: "Included in the plan. The scanner's CD opens without installing each imaging centre's viewer.",
        es: "Incluido en el plan. El CD del tomógrafo se abre sin instalar el visor de cada centro.",
    },
    soon: {
        en: "Smile design in 2D and 3D: coming soon. The rest of DX — including AI on X-rays and AI cephalometry — is available.",
        es: "Diseño de sonrisa en 2D y 3D: próximamente. El resto de DX —incluidas las placas y la cefalometría con IA— está disponible.",
    },
};

export const dcDxItems: Item[] = [
    {
        title: { en: "CBCT viewer", es: "Visor de tomografía" },
        text: {
            en: "Slices, measurements, reconstructed panoramic and cross-sections, straight from the DICOM study.",
            es: "Cortes, mediciones, panorámica reconstruida y transversales, directo del estudio DICOM.",
        },
    },
    {
        title: { en: "3D, tooth by tooth", es: "3D, pieza por pieza" },
        text: {
            en: "The CBCT in 3D, separated into teeth, bone and canal. Tap a tooth and its axial, bucco-lingual and mesio-distal views appear.",
            es: "La tomografía en 3D, separada en dientes, hueso y conducto. Al tocar un diente aparecen el axial, el vestíbulo-oral y el mesio-distal.",
        },
    },
    {
        title: { en: "3D periodontal chart", es: "Periodontograma 3D" },
        text: {
            en: "The gingiva from the intraoral scan, laid over the bone from the CBCT.",
            es: "La encía del escaneo intraoral sobre el hueso de la tomografía.",
        },
    },
    {
        title: { en: "Implant planning", es: "Planificación de implantes" },
        text: {
            en: "On the CBCT, with margins to the canal, the sinus and neighbouring teeth checked against published thresholds — it suggests, never blocks — and a surgical guide to print.",
            es: "Sobre la tomografía, con márgenes al conducto, al seno y a las piezas vecinas contra umbrales publicados —sugiere, nunca bloquea— y la guía quirúrgica para imprimir.",
        },
    },
    {
        title: { en: "AI on X-rays", es: "Placas con IA" },
        text: {
            en: "Marks what is worth looking at, tooth by tooth; only what the dentist confirms reaches the odontogram, through the same path as marking it by hand.",
            es: "Marca lo que conviene mirar, pieza por pieza; al odontograma llega solo lo que el odontólogo confirma, por el mismo camino que marcarlo a mano.",
        },
    },
    {
        title: { en: "AI cephalometry", es: "Cefalometría con IA" },
        text: {
            en: "Proposes the landmarks (Ricketts, Steiner, McNamara and more); the professional reviews them before the report.",
            es: "Propone los puntos (Ricketts, Steiner, McNamara y más); el profesional los revisa antes del informe.",
        },
    },
];

export const dcGateway: Dict = {
    eyebrow: { en: "Interoperability · DICOM", es: "Interoperabilidad · DICOM" },
    status: { en: "In final testing — not yet available", es: "En la etapa final de pruebas — todavía no disponible" },
    title: { en: "DentalCore Gateway", es: "DentalCore Gateway" },
    text: {
        en: "Installed once on a computer in the practice, it will connect the imaging equipment — X-ray, CBCT and intraoral scanner — to DentalCore over DICOM, the international standard for medical imaging. Studies will arrive without a CD or a USB stick, ready to join the patient's record. When it is ready, each clinic will switch it on from its settings.",
        es: "Se instala una vez en una computadora del consultorio y conectará los equipos de imágenes —rayos, tomógrafo y escáner intraoral— con DentalCore por DICOM, el estándar internacional de la imagen médica. Los estudios llegarán sin CD ni pendrive, listos para sumarse a la ficha. Cuando esté listo, cada clínica lo activa desde su configuración.",
    },
    note: {
        en: "Note from Ignacio Naveilhan, CTO",
        es: "Nota de Ignacio Naveilhan, CTO",
    },
};

export const dcGatewayPoints: Record<Locale, string>[] = [
    {
        en: "No image is assigned to a patient on its own: it waits in a DX tray, the system suggests the patient and a person confirms.",
        es: "Ninguna imagen se asigna sola a un paciente: queda en una bandeja de DX, el sistema sugiere el paciente y una persona confirma.",
    },
    {
        en: "An arriving study does not set the AI to work by itself.",
        es: "Que llegue un estudio no pone a trabajar a la IA por su cuenta.",
    },
    {
        en: "CBCT scans leave the practice without the patient's personal data.",
        es: "Las tomografías salen del consultorio sin los datos personales del paciente.",
    },
    {
        en: "It works only inside the practice's network, and every study that arrives is logged.",
        es: "Trabaja solo dentro de la red del consultorio, y cada estudio que llega queda registrado.",
    },
];

export const dcPathology: Dict = {
    eyebrow: { en: "Oral pathology · Rule engine", es: "Patología oral · Motor de reglas" },
    title: {
        en: "Differential support for oral lesions — built on the literature, not on a model",
        es: "Apoyo al diferencial de lesiones orales, construido sobre la literatura y no sobre un modelo",
    },
    intro: {
        en: "Most oral cancers are still found late, and the general dentist is often the first professional to see the lesion. DentalCore guides the lesion record against 62 entities audited clinically one by one, ranks the compatible ones by likelihood ratios, and asks for the missing data before showing a result — to avoid anchoring. Alarm signs run on a separate channel that always takes precedence, and an alarm is never labelled as a diagnosis. A lesion with alarm signs, or more than 30 days without a check-up, becomes a task. The diagnosis belongs to the professional.",
        es: "La mayoría de los cánceres orales todavía se detectan tarde, y el odontólogo general suele ser el primer profesional que ve la lesión. DentalCore guía el registro de la lesión contra 62 entidades auditadas clínicamente una por una, ordena las compatibles por razones de verosimilitud y pregunta lo que falta antes de mostrar un resultado, para evitar el anclaje. Los signos de alarma van por un canal aparte que siempre manda, y una alarma nunca se rotula como diagnóstico. Una lesión con signos de alarma o con más de 30 días sin control pasa a Tareas. El diagnóstico es del profesional.",
    },
    statNum: { en: "62", es: "62" },
    statLabel: { en: "clinically audited entities", es: "entidades auditadas clínicamente" },
    stat2num: { en: "14", es: "14" },
    stat2label: {
        en: "referral criteria with a cited source (NICE NG12, AAOMS, WHO)",
        es: "criterios de derivación con fuente citada (NICE NG12, AAOMS, OMS)",
    },
    stat3num: { en: "0", es: "0" },
    stat3label: {
        en: "generative models involved — the compatibility index is explicitly not a probability",
        es: "modelos generativos involucrados — el índice de compatibilidad no es una probabilidad",
    },
    sourcesTitle: { en: "Built on international reference literature", es: "Construido sobre literatura de referencia internacional" },
    source1: { en: "Bagán, Jiménez, Murillo — Medicina Bucal", es: "Bagán, Jiménez, Murillo — Medicina Bucal" },
    source2: { en: "Neville, Damm, Allen, Chi — Oral and Maxillofacial Pathology", es: "Neville, Damm, Allen, Chi — Oral and Maxillofacial Pathology" },
    source3: { en: "Sapp, Eversole, Wysocki — Contemporary Oral and Maxillofacial Pathology", es: "Sapp, Eversole, Wysocki — Patología Oral y Maxilofacial Contemporánea" },
};

export const dcEngines: Dict = {
    eyebrow: { en: "Clinical decision support", es: "Soporte a la decisión clínica" },
    title: { en: "What the 14 clinical engines do in practice", es: "Qué hacen los 14 motores clínicos en la práctica" },
    intro: {
        en: "Deterministic, reproducible and auditable: the same data always gives the same suggestion, and each one says which guideline or criterion it comes from. The clinical logic was designed by a dentist and lives on the server — and no threshold ships without a published source or a clinician's signature: without one, the rule stays switched off.",
        es: "Determinísticos, reproducibles y auditables: los mismos datos dan siempre la misma sugerencia, y cada una dice de qué guía o criterio sale. La lógica clínica la diseñó un odontólogo y vive en el servidor, y ningún umbral se usa sin fuente publicada o firma de un clínico: sin eso, la regla queda apagada.",
    },
};

export const dcEngineItems: Item[] = [
    {
        title: { en: "Medical interconsultation", es: "Interconsulta médica" },
        text: {
            en: "14 conditions × 6 procedure types × 4 risk levels, with a letter carrying the dentist's licence number. An \"unfit\" result stops the procedure; going ahead requires a written reason.",
            es: "14 condiciones × 6 tipos de procedimiento × 4 niveles de riesgo, con carta con la matrícula del odontólogo. Un «no apto» frena, y seguir igual exige el motivo por escrito.",
        },
    },
    {
        title: { en: "Prescribing safety", es: "Seguridad al recetar" },
        text: {
            en: "40 generics coded in SNOMED CT, checked against allergies, interactions, pregnancy by trimester and breastfeeding. Prescriptions are voided with a reason, never edited, and prescribing requires two-step verification.",
            es: "40 genéricos con códigos SNOMED CT, cruzados con alergias, interacciones, embarazo por trimestre y lactancia. Las recetas se anulan con motivo, nunca se editan, y recetar exige verificación en dos pasos.",
        },
    },
    {
        title: { en: "Medical risk, always visible", es: "Riesgo médico siempre a la vista" },
        text: {
            en: "Conditions, allergies and medication become a risk level, contraindications and recommendations, shown on 10 treatment screens and in the appointment.",
            es: "Condiciones, alergias y medicación se convierten en nivel de riesgo, contraindicaciones y recomendaciones, a la vista en 10 pantallas de tratamiento y en el turno.",
        },
    },
    {
        title: { en: "Treatment plan", es: "Plan de tratamiento" },
        text: {
            en: "8 phases built from the odontogram. A deep caries leaves the decision open instead of billing a root canal; a procedure is never duplicated on the same tooth; with alternatives, only the chosen one is quoted.",
            es: "8 fases armadas desde el odontograma. Una caries profunda deja la conducta abierta en vez de cobrar una endodoncia; nunca se duplica una prestación en la misma pieza; con alternativas, se cotiza solo la elegida.",
        },
    },
    {
        title: { en: "Periodontics", es: "Periodoncia" },
        text: {
            en: "6 sites per tooth, the 2018 classification (stage and grade), the EFP recommendation with its source, and O'Leary's plaque index — above 20 % plaque, periodontal surgery is not suggested.",
            es: "6 sitios por pieza, clasificación 2018 (estadio y grado), la recomendación de la EFP con su fuente e índice de placa de O'Leary: con más del 20 % de placa no se sugiere cirugía periodontal.",
        },
    },
    {
        title: { en: "Emergencies in the chair", es: "Emergencias en el sillón" },
        text: {
            en: "8 medical emergencies step by step, with the adrenaline dose for the patient's age; blood pressure above 180/110 warns on entering surgery or urgent care; IADT trauma follow-ups go to the plan.",
            es: "8 emergencias médicas paso a paso, con la dosis de adrenalina para la edad del paciente; presión por encima de 180/110 avisa al entrar a cirugía o urgencias; controles IADT de traumatismos al plan.",
        },
    },
    {
        title: { en: "Third molar", es: "Tercer molar" },
        text: {
            en: "Difficulty calculated with Winter and Pell & Gregory, relation to the nerve and roots; one-click referral to maxillofacial surgery when it is very high.",
            es: "Dificultad calculada con Winter y Pell y Gregory, relación con el nervio y raíces; derivación a maxilofacial en un clic cuando es muy alta.",
        },
    },
    {
        title: { en: "Implants and prosthetics", es: "Implantes y prótesis" },
        text: {
            en: "Peri-implant alert (2 mm or more of bone loss against the baseline X-ray, with bleeding or suppuration, after the first year of loading); removable partial denture design suggested by rules from the literature; each implant linked to its lot.",
            es: "Alerta periimplantaria (pérdida ósea de 2 mm o más contra la radiografía de base, con sangrado o supuración, después del primer año de carga); diseño de PPR sugerido por reglas de la literatura; cada implante vinculado a su lote.",
        },
    },
    {
        title: { en: "Paediatric dentistry", es: "Odontopediatría" },
        text: {
            en: "Caries risk, eruption chronology, Frankl scale, habit alerts with referral, and a reference dose by weight for the professional to verify.",
            es: "Riesgo de caries, cronología de erupción, escala de Frankl, alertas de hábitos con derivación y un cálculo de referencia de dosis por peso, para que el profesional lo verifique.",
        },
    },
    {
        title: { en: "Orthodontics", es: "Ortodoncia" },
        text: {
            en: "Quick cephalometry (SNA, SNB, ANB, Wits, FMA, IMPA) interpreted; Steiner, Downs or Ricketts with their norms.",
            es: "Cefalometría rápida (SNA, SNB, ANB, Wits, FMA, IMPA) interpretada; Steiner, Downs o Ricketts con sus normas.",
        },
    },
    {
        title: { en: "Informed consent", es: "Consentimiento informado" },
        text: {
            en: "22 templates filled in with the patient's own risks, signed on screen or remotely with ID verification, and a warning when it is missing before surgery. It is an electronic signature, not a certified digital signature.",
            es: "22 plantillas que se completan con los riesgos del paciente, firmadas en pantalla o a distancia con verificación de DNI, y aviso si falta antes de una cirugía. Es firma electrónica, no firma digital certificada.",
        },
    },
    {
        title: { en: "Oral health index and tasks", es: "Índice de salud oral y tareas" },
        text: {
            en: "A 0–100 index from structure, biology and function, tracked over time; 25 task types that open and close on their own — overdue check-ups, unrestored root canals, unpaid balances.",
            es: "Un índice de 0 a 100 desde estructura, biología y función, con su evolución; 25 tipos de tareas que se abren y se cierran solas: controles vencidos, endodoncias sin reconstruir, deudas.",
        },
    },
];

export const dcModules: Dict = {
    eyebrow: { en: "Clinical record", es: "Historia clínica" },
    title: { en: "15 clinical modules", es: "15 módulos clínicos" },
    intro: {
        en: "The odontogram (more than 50 findings, permanent and primary dentition), the periodontal chart (every visit saved as a version) and 13 specialties. Progress notes and prescriptions are never edited or deleted — they are voided — and reception and assistants do not see clinical data.",
        es: "El odontograma (más de 50 hallazgos, dentición permanente y temporaria), el periodontograma (cada visita guardada como versión) y 13 especialidades. Las evoluciones y las recetas no se editan ni se borran: se anulan. Recepción y asistentes no ven lo clínico.",
    },
};

export const dcModuleList: Record<Locale, string>[] = [
    { en: "Odontogram", es: "Odontograma" },
    { en: "Periodontal chart", es: "Periodontograma" },
    { en: "General consultation", es: "Consulta general" },
    { en: "Endodontics", es: "Endodoncia" },
    { en: "Oral surgery (8 types)", es: "Cirugía (8 tipos)" },
    { en: "Periodontics", es: "Periodoncia" },
    { en: "Restorations", es: "Restauraciones" },
    { en: "Rehabilitation (6 modules)", es: "Rehabilitación (6 módulos)" },
    { en: "Orthodontics", es: "Ortodoncia" },
    { en: "Whitening", es: "Blanqueamiento" },
    { en: "Facial aesthetics (13 zones)", es: "Estética facial (13 zonas)" },
    { en: "TMJ", es: "ATM" },
    { en: "Urgent care (5 types)", es: "Urgencias (5 tipos)" },
    { en: "Oral pathology", es: "Patología oral" },
    { en: "Paediatric dentistry", es: "Odontopediatría" },
];

export const dcPractice: Dict = {
    eyebrow: { en: "Running the practice", es: "Gestión del consultorio" },
    title: { en: "Everything else, in the same system", es: "Todo lo demás, en el mismo sistema" },
    intro: {
        en: "One plan with every feature: there are no cut-down tiers or modules sold separately.",
        es: "Un solo plan con todas las funciones: no hay versiones recortadas ni módulos que se paguen aparte.",
    },
};

export const dcPracticeItems: Item[] = [
    {
        title: { en: "Scheduling and the official WhatsApp API", es: "Agenda y API oficial de WhatsApp" },
        text: {
            en: "Day, 3-day, week and month views, a kanban board and a waiting room. 7 automatic messages through Meta's official API (48 h confirmation, 24 h reminder, post-op, overdue check-ups, periodontal maintenance, birthday, lab work ready), off by default and switched on one by one. There is no bot chatting with patients.",
            es: "Vista de día, 3 días, semana y mes, tablero kanban y sala de espera. 7 mensajes automáticos por la API oficial de Meta (confirmación 48 h antes, recordatorio 24 h antes, post-operatorio, controles vencidos, mantenimiento periodontal, cumpleaños, trabajo de laboratorio listo), apagados por defecto y que se activan uno por uno. No hay un bot que converse con el paciente.",
        },
    },
    {
        title: { en: "Video consultations, included", es: "Videoconsultas incluidas" },
        text: {
            en: "No per-consultation cost and no time limit. DentalCore's own room: video goes straight between browsers, encrypted, and is not recorded; up to 3 people, screen sharing and the patient's X-rays with a pen and pointer, and notes that flow into the clinical record.",
            es: "Sin costo por consulta ni tope de duración. La sala es propia de DentalCore: el video va directo entre navegadores, cifrado, y no se graba; hasta 3 personas, compartir pantalla y las radiografías de la ficha con lápiz y puntero, y notas que pasan solas a la historia clínica.",
        },
    },
    {
        title: { en: "Laboratory and inventory", es: "Laboratorio e insumos" },
        text: {
            en: "Lab orders with a 3D STL/OBJ viewer and an A–F rating per lab. Stock by lot, first-expiring first; each implant linked to its lot and its patient; cost and margin per procedure.",
            es: "Órdenes de laboratorio con visor 3D de STL y OBJ y calificación de la A a la F por laboratorio. Stock por lote, primero lo que vence primero; cada implante vinculado a su lote y a su paciente; costo y margen por prestación.",
        },
    },
    {
        title: { en: "Sani, the voice assistant", es: "Sani, el asistente de voz" },
        text: {
            en: "Dictate the odontogram or the periodontal chart, ask \"who's next?\", open a record or hear the patient's allergies — with fixed rules, no AI. Free-form orders use AI only with the clinic's own key.",
            es: "Dictarle el odontograma o el periodontograma, preguntar «¿quién sigue?», abrir una ficha o escuchar las alergias del paciente, con reglas fijas y sin IA. Las órdenes libres usan IA solo con la clave propia de la clínica.",
        },
    },
    {
        title: { en: "Analytics and patient recovery", es: "Analíticas y recupero de pacientes" },
        text: {
            en: "Production, agenda, patients and professionals by period. Unscheduled treatment, recall in 4 columns and a 5-stage lead funnel — no AI and no social-media integration.",
            es: "Producción, agenda, pacientes y profesionales por período. Tratamientos sin agendar, recall en 4 columnas y embudo de interesados en 5 etapas, sin IA y sin integración con redes sociales.",
        },
    },
    {
        title: { en: "Web and desktop", es: "Web y escritorio" },
        text: {
            en: "Runs in the browser with nothing to install, on a computer or a phone, or as a desktop app for Windows 10 and 11. The Android app is in preparation.",
            es: "Se usa desde el navegador sin instalar nada, en la compu o en el celular, o como app de escritorio para Windows 10 y 11. La app para Android está en preparación.",
        },
    },
];

export const dcFinance: Dict = {
    eyebrow: { en: "Finance", es: "Finanzas" },
    title: { en: "Payment, cash box and e-invoice, chained", es: "Cobro, caja y factura, encadenados" },
    intro: {
        en: "The patient pays by QR or link with Mercado Pago (Argentina) or by card or PayPal (every country); the payment lands in the right cash box and the invoice reaches the patient by WhatsApp or email. Several tax IDs in one clinic: each cash box invoices with its own, so each professional can bill their own work. DentalCore is never the intermediary of an invoice: it is signed with the clinic's own certificate.",
        es: "El paciente paga con QR o link de Mercado Pago (Argentina) o con tarjeta o PayPal (todos los países); el cobro entra a la caja que corresponde y la factura le llega por WhatsApp o mail. Varios CUIT en la misma clínica: cada caja factura con el suyo, así cada profesional factura lo propio. DentalCore nunca es intermediario de una factura: se firma con el certificado de la clínica.",
    },
};

export const dcLatam: Dict = {
    eyebrow: { en: "Coverage", es: "Cobertura" },
    title: { en: "8 countries, each with its own rules", es: "8 países, cada uno con sus reglas" },
    intro: {
        en: "Currency, ID document, the name of the coverage (obra social, isapre, EPS, insurer…), the tax authority and the cited regulations change by country. Electronic invoicing outside Argentina has been available since 28 October 2026. Not sold in Europe.",
        es: "Moneda, documento de identidad, nombre de la cobertura (obra social, isapre, EPS, aseguradora…), organismo y normas citadas cambian con cada país. La factura electrónica fuera de Argentina está disponible desde el 28/10/2026. No se vende en Europa.",
    },
};

export const dcCountries: { name: string; invoice: string; coverage: Record<Locale, string> }[] = [
    { name: "Argentina", invoice: "ARCA", coverage: { en: "65 obras sociales and prepaid plans, 14 with their own codes", es: "65 obras sociales y prepagas, 14 con códigos propios" } },
    { name: "México", invoice: "CFDI 4.0 · SAT", coverage: { en: "20 insurers and institutions (IMSS, ISSSTE…)", es: "20 aseguradoras e instituciones (IMSS, ISSSTE…)" } },
    { name: "Chile", invoice: "SII", coverage: { en: "Fonasa by bracket and Isapres", es: "Fonasa por tramo e Isapres" } },
    { name: "Colombia", invoice: "DIAN", coverage: { en: "EPS and prepaid medicine", es: "EPS y medicina prepagada" } },
    { name: "Perú", invoice: "SUNAT", coverage: { en: "EPS, EsSalud and SIS", es: "EPS, EsSalud y SIS" } },
    { name: "Ecuador", invoice: "SRI", coverage: { en: "IESS and insurers", es: "IESS y seguros" } },
    { name: "Uruguay", invoice: "DGI", coverage: { en: "Mutual providers and ASSE", es: "Mutualistas y ASSE" } },
    { name: "Paraguay", invoice: "SIFEN · DNIT", coverage: { en: "IPS and prepaid plans", es: "IPS y prepagas" } },
];

export const dcInterop: Dict = {
    eyebrow: { en: "Interoperability and data", es: "Interoperabilidad y datos" },
    title: { en: "Standards in, standards out", es: "Estándares para entrar y para salir" },
};

export const dcInteropItems: Item[] = [
    {
        title: { en: "HL7 FHIR", es: "HL7 FHIR" },
        text: {
            en: "Export and import in FHIR R5, import in R4, and read keys for third parties that are revocable and audited. Coding in SNOMED CT (medication), LOINC and ISO 3950 (FDI). Not yet connected to Argentina's national health interoperability network; \"ready to integrate\" implies no endorsement by health authorities.",
            es: "Exportación e importación HL7 FHIR R5, importación R4 y claves de lectura para terceros, revocables y auditadas. Codificación SNOMED CT (medicamentos), LOINC e ISO 3950 (FDI). Todavía no está conectado a la Red Nacional de Interoperabilidad en Salud; «preparado para integrarse» no implica endoso de organismos de salud.",
        },
    },
    {
        title: { en: "Free migration", es: "Migración sin costo" },
        text: {
            en: "Patients from Excel, Google Sheets, CSV or FHIR with column mapping and a row-by-row preview; appointments from Google Calendar, Outlook or iPhone via .ics; another system's clinical history via FHIR, without overwriting anything. Done with the team, at no cost.",
            es: "Pacientes desde Excel, Google Sheets, CSV o FHIR con mapeo de columnas y vista previa fila por fila; turnos desde Google Calendar, Outlook o iPhone por .ics; la historia clínica de otro sistema por FHIR, sin pisar nada. Se hace con el equipo, sin costo.",
        },
    },
    {
        title: { en: "Your data, always yours", es: "Los datos, siempre tuyos" },
        text: {
            en: "Full export of the clinic at any time, even when suspended: per patient, PDF and FHIR with images and documents. No lock-in period.",
            es: "Exportación completa de la clínica en cualquier momento, incluso suspendida: por paciente, PDF y FHIR con imágenes y documentos. Sin permanencia.",
        },
    },
];

export const dcSecurity: Dict = {
    eyebrow: { en: "Security", es: "Seguridad" },
    title: { en: "Each clinic in its own database", es: "Cada clínica en su propia base de datos" },
};

export const dcSecurityItems: Record<Locale, string>[] = [
    {
        en: "An isolated database per clinic; everything travels encrypted (TLS); files in private storage with temporary links.",
        es: "Una base de datos aislada por clínica; todo viaja cifrado (TLS); los archivos van a almacenamiento privado con enlaces temporales.",
    },
    {
        en: "Backups encrypted with AES-256-GCM before leaving the service, 8 copies kept and a restore tested every month.",
        es: "Backups cifrados con AES-256-GCM antes de salir del servicio, 8 copias guardadas y una restauración probada todos los meses.",
    },
    {
        en: "Sessions expire after 2 hours idle; two-step verification, mandatory for prescribing.",
        es: "La sesión vence a las 2 h sin uso; verificación en dos pasos, obligatoria para recetar.",
    },
    {
        en: "An audit log of every change and every record opened, with user, IP and device — it cannot be edited or deleted.",
        es: "Registro de auditoría de cada cambio y cada ficha abierta, con usuario, IP y dispositivo: no se puede editar ni borrar.",
    },
    {
        en: "Follows the ISO/IEC 27001 controls. It is not certified.",
        es: "Sigue los controles de ISO/IEC 27001. No está certificado.",
    },
];

export const dcPricing: Dict = {
    eyebrow: { en: "Pricing", es: "Precio" },
    title: { en: "One plan, everything included", es: "Un solo plan, todo incluido" },
    text: {
        en: "USD 50 a month with 2 users and 50 GB, plus USD 10 a month for each additional user. A user is anyone with their own login, in any role; patients are unlimited and free. Video consultations are included; only SMS and extra storage are added by use. One-week free trial, no automatic debit and no lock-in.",
        es: "USD 50 por mes con 2 usuarios y 50 GB, más USD 10 por mes por cada usuario adicional. Usuario es cualquier persona con cuenta propia, con cualquier rol; los pacientes son ilimitados y no se cobran. Las videoconsultas van incluidas; solo se suman por uso los SMS y el espacio extra. Una semana de prueba gratis, sin débito automático ni permanencia.",
    },
    btn: { en: "See pricing on dentalcore.app", es: "Ver el precio en dentalcore.app" },
};

export const dcEvidence: Dict = {
    eyebrow: { en: "Evidence", es: "Evidencia" },
    title: { en: "Why decision support is worth building", es: "Por qué vale la pena construir soporte a la decisión" },
    intro: {
        en: "Clinical decision support has decades of evidence in medicine. DentalCore applies to dentistry what that evidence says makes it work.",
        es: "El soporte a la decisión clínica tiene décadas de evidencia en medicina. DentalCore lleva a la odontología lo que esa evidencia dice que lo hace funcionar.",
    },
};

// Each figure is stated the way its source reports it.
export const dcEvidenceItems: { stat: string; text: Record<Locale, string>; source: string }[] = [
    {
        stat: "64%",
        text: {
            en: "of controlled trials found that decision support improved practitioner performance (62 of 97)",
            es: "de los ensayos controlados encontró que el soporte a la decisión mejoró el desempeño del profesional (62 de 97)",
        },
        source: "Garg et al., JAMA 2005",
    },
    {
        stat: "68%",
        text: {
            en: "of trials showed a significant improvement in clinical practice — more often when support is automatic and built into the workflow",
            es: "de los ensayos mostró una mejora significativa de la práctica clínica, más todavía cuando el soporte es automático y está dentro del flujo de trabajo",
        },
        source: "Kawamoto et al., BMJ 2005",
    },
    {
        stat: "4 / 4",
        text: {
            en: "of Kawamoto's features of effective decision support are met by DentalCore's design",
            es: "de las características de Kawamoto para un soporte a la decisión eficaz las cumple el diseño de DentalCore",
        },
        source: "Di Tullio, Zenodo 2026",
    },
];

export const dcResearch: Dict = {
    eyebrow: { en: "Research", es: "Investigación" },
    title: { en: "Published, open-access work", es: "Trabajos publicados, de acceso abierto" },
    intro: {
        en: "Two open-access preprints on Zenodo under CC BY 4.0, both by Alfredo Di Tullio. Preprints have not gone through peer review.",
        es: "Dos preprints de acceso abierto en Zenodo con licencia CC BY 4.0, ambos de Alfredo Di Tullio. Los preprints no pasan por revisión por pares.",
    },
    read: { en: "Read on Zenodo", es: "Leer en Zenodo" },
};

export const dcBehind: Dict = {
    eyebrow: { en: "Behind the project", es: "Detrás del proyecto" },
    title: { en: "Who builds it, and why", es: "Quién lo construye, y por qué" },
    p1: {
        en: "DentalCore grew out of my training as a dentist (UNLP, 2017) and years of writing software. After clinical practice in Argentina, I was tired of dental software that was either a glorified spreadsheet or a pile of US-centric features that ignored Latin American reality. The real shift came from a clinical question: why do general dentists — often the first to see an oral cancer — have no decision support in the chair?",
        es: "DentalCore nació de mi formación como odontólogo (UNLP, 2017) y de años de escribir software. Después de la práctica clínica en Argentina, me cansé del software dental que era o un Excel glorificado o un montón de funciones pensadas para EE.UU. que ignoraban la realidad latinoamericana. El cambio real vino de una pregunta clínica: ¿por qué el odontólogo general, que muchas veces es el primero en ver un cáncer oral, no tiene ningún soporte a la decisión en el sillón?",
    },
    p2: {
        en: "Today it is a team. I designed the clinical logic of the engines; Ignacio Naveilhan, CTO, with more than 22 years in software across Argentina and Spain, leads the platform's architecture. Its continuing-education arm, DentalCore Academy, teaches artificial intelligence applied to dentistry.",
        es: "Hoy es un equipo. Yo diseñé la lógica clínica de los motores; Ignacio Naveilhan, CTO, con más de 22 años en desarrollo de software entre Argentina y España, lidera la arquitectura de la plataforma. Su área de formación continua, DentalCore Academy, enseña inteligencia artificial aplicada a la odontología.",
    },
};
