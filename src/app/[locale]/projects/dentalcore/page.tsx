"use client";

import Link from "@/components/LocaleLink";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/i18n/context";
import {
    dcHero, dcFacts, dcCdss, dcRule, dcDx, dcDxItems, dcGateway, dcGatewayPoints,
    dcPathology, dcEngines, dcEngineItems, dcModules, dcModuleList,
    dcPractice, dcPracticeItems, dcFinance, dcLatam, dcCountries,
    dcInterop, dcInteropItems, dcSecurity, dcSecurityItems, dcPricing,
    dcEvidence, dcEvidenceItems, dcResearch, dcBehind,
} from "@/i18n/translations/dentalcore";

const papers = [
    {
        title: "¿Debe un odontólogo comprender cómo funciona la inteligencia artificial? Desafíos para la alfabetización en IA en la educación odontológica",
        meta: "Alfredo Di Tullio · Zenodo, 2026 · DOI 10.5281/zenodo.23835950 · CC BY 4.0",
        url: "https://zenodo.org/records/23835950",
    },
    {
        title: "DentalCore: Design and Implementation of a Rule-Based Clinical Decision Support System (CDSS) for Primary-Care Dentistry in Latin America",
        meta: "Alfredo Di Tullio · Zenodo, 2026 · DOI 10.5281/zenodo.20821942 · CC BY 4.0",
        url: "https://zenodo.org/records/20821942",
    },
];

export default function DentalCore() {
    const { locale, t } = useLanguage();
    const l = locale;

    return (
        <div className="container page">
            <Link href="/projects" className="back-link">
                <i className="fa-solid fa-arrow-left"></i>{" "}
                {l === "es" ? "Proyectos" : "Projects"}
            </Link>

            {/* Hero */}
            <Reveal as="section" className="project-hero">
                <span className="project-hero__label">{t(dcHero, "label")}</span>
                <h1 className="project-hero__title"><span className="gradient-text">DentalCore</span></h1>
                <p className="project-hero__summary">{t(dcHero, "summary")}</p>
                <div className="hero__actions">
                    <a href="https://dentalcore.app" target="_blank" rel="noreferrer" className="btn btn--primary">
                        {t(dcHero, "btnLive")} <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="https://dentalcore.app/blog/detectar-no-es-diagnosticar-ia-dental" target="_blank" rel="noreferrer" className="btn">
                        {t(dcHero, "btnSecondary")}
                    </a>
                </div>
            </Reveal>

            <Reveal as="section" className="section project-screenshot">
                <img src="/assets/img/portfolio/dentalcore.webp" alt="DentalCore — health information system for dentistry with clinical decision support" className="project-screenshot__img" />
            </Reveal>

            {/* Key facts */}
            <Reveal as="section" className="section">
                <div className="stats-row stats-row--four">
                    {dcFacts.map((f) => (
                        <div key={f.num + f.label.en} className="stat-card">
                            <span className="stat-card__num">{f.num}</span>
                            <span className="stat-card__label">{f.label[l]}</span>
                        </div>
                    ))}
                </div>
            </Reveal>

            {/* Category */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcCdss, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcCdss, "title")}</h2>
                    <p className="section__intro">{t(dcCdss, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="comparison">
                        <div className="comparison__col comparison__col--neutral">
                            <span className="comparison__label">{t(dcCdss, "pmsLabel")}</span>
                            <p className="comparison__text">{t(dcCdss, "pmsText")}</p>
                        </div>
                        <div className="comparison__col comparison__col--accent">
                            <span className="comparison__label">{t(dcCdss, "cdssLabel")}</span>
                            <p className="comparison__text">{t(dcCdss, "cdssText")}</p>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={2}>
                    <p className="pull-quote">{t(dcCdss, "quote")}</p>
                </Reveal>
            </section>

            {/* Product rule: where AI is and isn't used */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcRule, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcRule, "title")}</h2>
                    <p className="section__intro">{t(dcRule, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="rule-grid">
                        <div className="comparison__col comparison__col--accent">
                            <span className="comparison__label">{t(dcRule, "noAiLabel")}</span>
                            <p className="comparison__text">{t(dcRule, "noAiText")}</p>
                        </div>
                        <div className="comparison__col comparison__col--neutral">
                            <span className="comparison__label">{t(dcRule, "voiceLabel")}</span>
                            <p className="comparison__text">{t(dcRule, "voiceText")}</p>
                        </div>
                        <div className="comparison__col comparison__col--neutral">
                            <span className="comparison__label">{t(dcRule, "imgLabel")}</span>
                            <p className="comparison__text">{t(dcRule, "imgText")}</p>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={2}>
                    <p className="section__intro dc-note">{t(dcRule, "why")}</p>
                </Reveal>
            </section>

            {/* DentalCore DX */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcDx, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcDx, "title")}</h2>
                    <p className="section__intro">{t(dcDx, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="feature-grid">
                        {dcDxItems.map((f) => (
                            <div key={f.title.en} className="feature">
                                <h3 className="feature__title">{f.title[l]}</h3>
                                <p className="feature__text">{f.text[l]}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>
                <Reveal delay={2}>
                    <p className="dc-note">
                        <span className="status-pill status-pill--soon">{l === "es" ? "Próximamente" : "Coming soon"}</span>{" "}
                        {t(dcDx, "soon")}
                    </p>
                </Reveal>
            </section>

            {/* DentalCore Gateway — stated as not yet available */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcGateway, "eyebrow")}</p>
                    <h2 className="section__title">
                        {t(dcGateway, "title")}{" "}
                        <span className="status-pill status-pill--testing">{t(dcGateway, "status")}</span>
                    </h2>
                    <p className="section__intro">{t(dcGateway, "text")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <ul className="check-list">
                        {dcGatewayPoints.map((p) => (
                            <li key={p.en}>{p[l]}</li>
                        ))}
                    </ul>
                    <a
                        href="https://dentalcore.app/blog/dicom-gateway-dentalcore-interoperabilidad-imagenes-dentales"
                        target="_blank"
                        rel="noreferrer"
                        className="dc-link"
                    >
                        {t(dcGateway, "note")} <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </Reveal>
            </section>

            {/* Oral pathology engine */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcPathology, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcPathology, "title")}</h2>
                    <p className="section__intro">{t(dcPathology, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="stats-row stats-row--three">
                        <div className="stat-card">
                            <span className="stat-card__num">{t(dcPathology, "statNum")}</span>
                            <span className="stat-card__label">{t(dcPathology, "statLabel")}</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-card__num">{t(dcPathology, "stat2num")}</span>
                            <span className="stat-card__label">{t(dcPathology, "stat2label")}</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-card__num">{t(dcPathology, "stat3num")}</span>
                            <span className="stat-card__label">{t(dcPathology, "stat3label")}</span>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={2}>
                    <div className="sources">
                        <h3 className="sources__title">{t(dcPathology, "sourcesTitle")}</h3>
                        <ul className="sources__list">
                            <li>{t(dcPathology, "source1")}</li>
                            <li>{t(dcPathology, "source2")}</li>
                            <li>{t(dcPathology, "source3")}</li>
                        </ul>
                    </div>
                </Reveal>
            </section>

            {/* The 14 engines in practice */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcEngines, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcEngines, "title")}</h2>
                    <p className="section__intro">{t(dcEngines, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="feature-grid">
                        {dcEngineItems.map((f) => (
                            <div key={f.title.en} className="feature">
                                <h3 className="feature__title">{f.title[l]}</h3>
                                <p className="feature__text">{f.text[l]}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Clinical modules */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcModules, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcModules, "title")}</h2>
                    <p className="section__intro">{t(dcModules, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <ul className="module-chips">
                        {dcModuleList.map((m) => (
                            <li key={m.en} className="tag">{m[l]}</li>
                        ))}
                    </ul>
                </Reveal>
            </section>

            {/* Practice management */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcPractice, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcPractice, "title")}</h2>
                    <p className="section__intro">{t(dcPractice, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="feature-grid">
                        {dcPracticeItems.map((f) => (
                            <div key={f.title.en} className="feature">
                                <h3 className="feature__title">{f.title[l]}</h3>
                                <p className="feature__text">{f.text[l]}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Finance + countries */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcFinance, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcFinance, "title")}</h2>
                    <p className="section__intro">{t(dcFinance, "intro")}</p>
                </Reveal>
            </section>

            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcLatam, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcLatam, "title")}</h2>
                    <p className="section__intro">{t(dcLatam, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="modules-grid">
                        {dcCountries.map((c) => (
                            <div key={c.name} className="module">
                                <h3 className="module__name">{c.name}</h3>
                                <p className="module__detail">
                                    <strong>{c.invoice}</strong> · {c.coverage[l]}
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Interoperability */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcInterop, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcInterop, "title")}</h2>
                </Reveal>
                <Reveal delay={1}>
                    <div className="feature-grid">
                        {dcInteropItems.map((f) => (
                            <div key={f.title.en} className="feature">
                                <h3 className="feature__title">{f.title[l]}</h3>
                                <p className="feature__text">{f.text[l]}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Security */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcSecurity, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcSecurity, "title")}</h2>
                </Reveal>
                <Reveal delay={1}>
                    <ul className="check-list">
                        {dcSecurityItems.map((s) => (
                            <li key={s.en}>{s[l]}</li>
                        ))}
                    </ul>
                </Reveal>
            </section>

            {/* Pricing */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcPricing, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcPricing, "title")}</h2>
                    <p className="section__intro">{t(dcPricing, "text")}</p>
                    <a href="https://dentalcore.app/pricing" target="_blank" rel="noreferrer" className="btn">
                        {t(dcPricing, "btn")} <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </Reveal>
            </section>

            {/* Evidence */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcEvidence, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcEvidence, "title")}</h2>
                    <p className="section__intro">{t(dcEvidence, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="stats-row stats-row--three">
                        {dcEvidenceItems.map((e) => (
                            <div key={e.stat} className="stat-card stat-card--with-source">
                                <span className="stat-card__num">{e.stat}</span>
                                <span className="stat-card__label">{e.text[l]}</span>
                                <span className="stat-card__source">{e.source}</span>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Research */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcResearch, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcResearch, "title")}</h2>
                    <p className="section__intro">{t(dcResearch, "intro")}</p>
                </Reveal>
                <Reveal delay={1}>
                    <div className="research-list">
                        {papers.map((p) => (
                            <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="research-card">
                                <h3 className="research-card__title">{p.title}</h3>
                                <p className="research-card__meta">{p.meta}</p>
                            </a>
                        ))}
                    </div>
                    <a
                        href="https://orcid.org/0009-0008-7398-9549"
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="dc-link"
                    >
                        ORCID 0009-0008-7398-9549 <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </Reveal>
            </section>

            {/* Behind the project */}
            <section className="section">
                <Reveal>
                    <p className="section__eyebrow">{t(dcBehind, "eyebrow")}</p>
                    <h2 className="section__title">{t(dcBehind, "title")}</h2>
                    <p className="about__intro" style={{ marginBottom: "1.25rem" }}>{t(dcBehind, "p1")}</p>
                    <p className="about__intro">{t(dcBehind, "p2")}</p>
                </Reveal>
            </section>
        </div>
    );
}
