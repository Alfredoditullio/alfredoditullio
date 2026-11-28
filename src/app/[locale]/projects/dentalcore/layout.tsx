import type { Metadata } from "next";
import { alternatesFor, byLocale, isLocale, localizedUrl, type Locale } from "@/i18n/routing";

const PATH = "/projects/dentalcore";

function copy(locale: Locale) {
    return {
        title: byLocale(
            locale,
            "DentalCore — Health information system for dentistry with clinical decision support",
            "DentalCore — Sistema de información en salud para odontología con soporte a la decisión clínica"
        ),
        description: byLocale(
            locale,
            "DentalCore is a health information system for dentistry with clinical decision support (CDSS), used in 8 Latin American countries: 15 clinical modules, 14 rule-based clinical engines, DentalCore DX imaging with AI-assisted reading the dentist confirms, the official WhatsApp API, included video consultations and e-invoicing in all 8 countries. Created by dentist Alfredo Di Tullio.",
            "DentalCore es un sistema de información en salud para odontología con soporte a la decisión clínica (CDSS), en uso en 8 países de América Latina: 15 módulos clínicos, 14 motores clínicos basados en reglas, imágenes con DentalCore DX y lectura asistida por IA que confirma el odontólogo, API oficial de WhatsApp, videoconsultas incluidas y factura electrónica en los 8 países. Creado por el odontólogo Alfredo Di Tullio."
        ),
    };
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale: raw } = await params;
    const locale: Locale = isLocale(raw) ? raw : "en";
    const { title, description } = copy(locale);
    return {
        title,
        description,
        keywords: [
            "DentalCore",
            "software dental",
            "software odontológico",
            "sistema de información en salud odontología",
            "CDSS odontología",
            "soporte a la decisión clínica",
            "dental software Latin America",
            "clinical decision support system dentistry",
            "DentalCore DX",
            "DICOM",
            "HL7 FHIR",
            "factura electrónica odontología",
            "Alfredo Di Tullio",
        ],
        alternates: alternatesFor(PATH, locale),
        openGraph: { title, description, url: localizedUrl(PATH, locale) },
    };
}

const COUNTRIES = ["Argentina", "México", "Chile", "Colombia", "Perú", "Ecuador", "Uruguay", "Paraguay"];

/*
 * The SoftwareApplication carries the SAME @id dentalcore.app uses
 * (https://dentalcore.app/#software), so both sites describe one entity and
 * crawlers merge them instead of seeing two DentalCores. Every claim mirrors
 * dentalcore.app/llms.txt; keep them in sync — this block is machine-readable
 * and any model will quote a stale number from it.
 */
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "SoftwareApplication",
            "@id": "https://dentalcore.app/#software",
            name: "DentalCore",
            url: "https://dentalcore.app",
            applicationCategory: "HealthApplication",
            applicationSubCategory: "Health information system (HIS) for dentistry with clinical decision support (CDSS)",
            operatingSystem: "Web, Windows 10, Windows 11",
            inLanguage: "es",
            description:
                "Health information system for dentistry with clinical decision support (CDSS), used by dental clinics in 8 Latin American countries. Digital clinical records with an interactive odontogram and periodontal chart, 15 clinical modules and 14 rule-based clinical engines built on published guidelines. DentalCore does not use generative models for clinical decisions: AI is used only to read images (DentalCore DX, where the dentist confirms every mark) and, optionally, in a voice assistant that runs on the clinic's own API key. The tool suggests; the dentist decides and signs.",
            publisher: { "@id": "https://dentalcore.app/#organization" },
            author: { "@id": "https://www.alfredoditullio.com/#person" },
            creator: [
                { "@id": "https://www.alfredoditullio.com/#person" },
                { "@id": "https://dentalcore.app/about#ignacio-naveilhan" },
            ],
            areaServed: COUNTRIES.map((name) => ({ "@type": "Country", name })),
            citation: [
                { "@id": "https://doi.org/10.5281/zenodo.20821942" },
                { "@id": "https://doi.org/10.5281/zenodo.23835950" },
            ],
            offers: {
                "@type": "Offer",
                price: "50",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                description:
                    "One plan with every feature: USD 50/month with 2 users and 50 GB, plus USD 10/month per additional user (up to 100). A user is anyone with their own login, in any role; patients are unlimited and free. Video consultations included; SMS and extra storage billed by use. One-week free trial, no automatic debit, no lock-in.",
                url: "https://dentalcore.app/pricing",
            },
            featureList: [
                "15 clinical modules: odontogram, periodontal chart and 13 specialties",
                "14 rule-based clinical engines built on published guidelines",
                "Odontogram with more than 50 findings, permanent and primary dentition",
                "Periodontal chart: 6 sites per tooth, 2018 classification, EFP recommendation with its source",
                "Oral pathology: guided lesion record against 62 clinically audited entities and 14 referral criteria with cited sources (NICE NG12, AAOMS, WHO); the diagnosis is the professional's",
                "Medical interconsultation: 14 conditions × 6 procedure types × 4 risk levels",
                "Prescribing checks: 40 generics coded in SNOMED CT against allergies, interactions, pregnancy by trimester and breastfeeding",
                "Treatment plan in 8 phases built from the odontogram",
                "8 medical emergencies in the chair with the adrenaline dose by age",
                "22 informed-consent templates with remote signature and ID verification (electronic signature, not certified digital signature)",
                "DentalCore DX: CBCT viewer, 3D segmentation into teeth, bone and canal, 3D periodontal chart, implant planning with a printable surgical guide",
                "AI-assisted reading of panoramic and periapical X-rays and AI cephalometry; the dentist confirms or discards every mark",
                "Appointment scheduling with 7 automatic messages through the official WhatsApp (Meta) API",
                "Included video consultations: encrypted browser-to-browser, not recorded, up to 3 people",
                "Electronic invoicing in 8 countries: ARCA, CFDI 4.0 (SAT), SII, DIAN, SUNAT, SRI, DGI and SIFEN",
                "Payments by Mercado Pago QR or link (Argentina) and by card or PayPal (all countries)",
                "HL7 FHIR R5 export and import, FHIR R4 import; SNOMED CT, LOINC, ISO 3950 (FDI); DICOM",
                "An isolated database per clinic, AES-256-GCM encrypted backups and an immutable audit log; follows ISO/IEC 27001 controls (not certified)",
                "Web app and Windows 10/11 desktop app",
            ],
        },
        {
            "@type": "Person",
            "@id": "https://dentalcore.app/about#ignacio-naveilhan",
            name: "Ignacio Naveilhan",
            jobTitle: "CTO",
            worksFor: { "@id": "https://dentalcore.app/#organization" },
        },
        {
            "@type": "WebPage",
            "@id": "https://www.alfredoditullio.com/projects/dentalcore#webpage",
            url: "https://www.alfredoditullio.com/projects/dentalcore",
            name: "DentalCore",
            about: { "@id": "https://dentalcore.app/#software" },
            author: { "@id": "https://www.alfredoditullio.com/#person" },
            isPartOf: { "@id": "https://www.alfredoditullio.com/#website" },
            inLanguage: ["en", "es"],
        },
    ],
};

export default function DentalCoreLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {children}
        </>
    );
}
