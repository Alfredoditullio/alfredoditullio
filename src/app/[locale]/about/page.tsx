"use client";

import Reveal from "@/components/Reveal";
import HobbyFolder from "@/components/HobbyFolder";
import PhotoCarousel from "@/components/PhotoCarousel";
import { useLanguage } from "@/i18n/context";
import Link from "@/components/LocaleLink";
import {
    aboutHero, aboutByline, aboutAuthority, aboutEducation, aboutExperience, aboutOtc, aboutMeta,
    educationItems, experienceItems,
} from "@/i18n/translations/about";

const hobbySlides = [
    { src: "/assets/img/portfolio/basecamp.webp", alt: "Everest Base Camp", label: "Everest Base Camp · 2023" },
    { src: "/assets/img/portfolio/music.webp", alt: "Playing music", label: "Music" },
    { src: "/assets/img/portfolio/tennis.webp", alt: "Playing tennis", label: "Tennis" },
    { src: "/assets/img/portfolio/pepperina.webp", alt: "Pepperina", label: "Pepperina" },
    { src: "/assets/img/portfolio/jordan.webp", alt: "Jordan", label: "Jordan" },
];

export default function About() {
    const { locale, t } = useLanguage();

    return (
        <div className="container page">
            <Reveal as="section" className="hero">
                <span className="hero__eyebrow">{t(aboutHero, "eyebrow")}</span>
                <h1 className="hero__title">
                    {t(aboutHero, "title1")}
                    <span className="gradient-text">{t(aboutHero, "title2")}</span>
                </h1>
            </Reveal>

            <div className="about__grid">
                <div>
                    <Reveal>
                        <p className="about__intro">{t(aboutHero, "intro")}</p>
                    </Reveal>

                    <Reveal delay={1}>
                        <p className="about__byline">
                            {t(aboutByline, "authorPre")}
                            <Link href="/books/inteligencia-artificial-para-odontologos" className="about__byline-link">
                                {t(aboutByline, "book")}
                            </Link>
                            {t(aboutByline, "authorPost")}
                            <Link href="/projects/dentalcore" className="about__byline-link">
                                {t(aboutByline, "founder")}
                            </Link>
                            {t(aboutByline, "founderPost")}
                        </p>
                    </Reveal>

                    <Reveal delay={2}>
                        <p className="about__byline">
                            {t(aboutAuthority, "cred")}
                        </p>

                        <div className="creds">
                            <div className="creds__group">
                                <p className="creds__label">
                                    <i className="fa-solid fa-user-group"></i>{" "}
                                    {t(aboutAuthority, "membershipsLabel")}
                                </p>
                                <ul className="creds__list">
                                    <li className="creds__item">
                                        {t(aboutAuthority, "sloiaRole")}
                                        {/* Links to the authorities page, where the
                                            founding committee lists him. */}
                                        <a
                                            href={`https://sloia.org/${locale}/autoridades`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="creds__link"
                                        >
                                            {t(aboutAuthority, "sloia")}
                                        </a>
                                    </li>
                                    <li className="creds__item">{t(aboutAuthority, "saio")}</li>
                                    <li className="creds__item">{t(aboutAuthority, "aaaid")}</li>
                                    <li className="creds__item">
                                        <a
                                            href={`https://www.rcaaus.org/${locale}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="creds__link"
                                        >
                                            {t(aboutAuthority, "rcaaFull")}
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="creds__group">
                                <p className="creds__label">
                                    <i className="fa-solid fa-certificate"></i>{" "}
                                    {t(aboutAuthority, "trainingLabel")}
                                </p>
                                <ul className="creds__list">
                                    <li className="creds__item">{t(aboutAuthority, "stanford")}</li>
                                    <li className="creds__item">{t(aboutAuthority, "hopkins")}</li>
                                </ul>
                            </div>
                        </div>
                        <p className="research-label">
                            <i className="fa-solid fa-flask"></i>{" "}
                            {t(aboutAuthority, "researchLabel")}
                        </p>
                        <div className="research-list">
                            <a
                                href="https://zenodo.org/records/23835950"
                                target="_blank"
                                rel="noreferrer"
                                className="research-card"
                            >
                                <h3 className="research-card__title">
                                    {t(aboutAuthority, "paper2Title")}
                                </h3>
                                <p className="research-card__meta">
                                    {t(aboutAuthority, "paper2Meta")}
                                </p>
                            </a>
                            <a
                                href="https://zenodo.org/records/20821942"
                                target="_blank"
                                rel="noreferrer"
                                className="research-card"
                            >
                                <h3 className="research-card__title">
                                    {t(aboutAuthority, "researchTitle")}
                                </h3>
                                <p className="research-card__meta">
                                    {t(aboutAuthority, "researchMeta")}
                                </p>
                            </a>
                        </div>

                        {/* Official ORCID badge. rel="me" ties this page to the
                            ORCID record, which is the identity anchor shared
                            with dentalcore.app. */}
                        <a
                            id="cy-effective-orcid-url"
                            className="orcid-badge"
                            href="https://orcid.org/0009-0008-7398-9549"
                            target="orcid.widget"
                            rel="me noopener noreferrer"
                        >
                            <img
                                src="https://orcid.org/sites/default/files/images/orcid_16x16.png"
                                alt="ORCID iD icon"
                                width={16}
                                height={16}
                                className="orcid-badge__icon"
                            />
                            https://orcid.org/0009-0008-7398-9549
                        </a>
                    </Reveal>

                    <section className="section">
                        <Reveal><p className="section__eyebrow">{t(aboutEducation, "eyebrow")}</p></Reveal>
                        <Reveal delay={1}>
                            <div className="timeline">
                                {educationItems.map((item) => (
                                    <div key={item.org} className="timeline__item">
                                        <div className="timeline__year">{item.year}</div>
                                        <div>
                                            <h3 className="timeline__title">{item.title[locale]}</h3>
                                            <p className="timeline__org">{item.org}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </section>

                    <section className="section">
                        <Reveal><p className="section__eyebrow">{t(aboutExperience, "eyebrow")}</p></Reveal>
                        <Reveal delay={1}>
                            <div className="timeline">
                                {experienceItems.map((item) => (
                                    <div key={item.title.en} className="timeline__item">
                                        <div className="timeline__year">{item.year}</div>
                                        <div>
                                            <h3 className="timeline__title">{item.title[locale]}</h3>
                                            <p className="timeline__org">{item.org[locale]}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </section>

                    <section className="section">
                        <Reveal>
                            <p className="section__eyebrow">{t(aboutOtc, "eyebrow")}</p>
                            <h2 className="section__title">{t(aboutOtc, "title")}</h2>
                        </Reveal>
                        <Reveal delay={1}>
                            <HobbyFolder />
                        </Reveal>
                    </section>
                </div>

                <Reveal as="aside" delay={1}>
                    <div className="about__sidebar">
                        <div className="about__photo-wrap">
                            <img src="/assets/img/portfolio/yo-clinic.webp" alt="Clinical practice" className="about__photo" />
                            <span className="about__photo-caption">Clinical practice · La Plata</span>
                        </div>
                        <div className="about__photo-wrap">
                            <img src="/assets/img/portfolio/chef.webp" alt="Michelin-star kitchen" className="about__photo" />
                            <span className="about__photo-caption">Kiin-kiin · Copenhagen</span>
                        </div>
                        <div className="meta-list">
                            <div className="meta-list__item">
                                <span className="meta-list__label">{t(aboutMeta, "age")}</span>
                                <span className="meta-list__value">33</span>
                            </div>
                            <div className="meta-list__item">
                                <span className="meta-list__label">{t(aboutMeta, "basedIn")}</span>
                                <span className="meta-list__value">Melbourne, Australia</span>
                            </div>
                            <div className="meta-list__item">
                                <span className="meta-list__label">{t(aboutMeta, "email")}</span>
                                <span className="meta-list__value">info@alfredoditullio.com</span>
                            </div>
                            <div className="meta-list__item">
                                <span className="meta-list__label">{t(aboutMeta, "languages")}</span>
                                <span className="meta-list__value">ES · EN · FR · PT</span>
                            </div>
                        </div>
                        <div className="social-block">
                            <p className="social-block__label">{t(aboutMeta, "findMe")}</p>
                            <div className="social-block__row">
                                <a href="https://www.linkedin.com/in/alfredo-di-tullio/" target="_blank" rel="noreferrer" className="social-btn"><i className="fa-brands fa-linkedin-in"></i><span>LinkedIn</span></a>
                                <a href="https://www.instagram.com/alfred.ditu" target="_blank" rel="noreferrer" className="social-btn"><i className="fa-brands fa-instagram"></i><span>Instagram</span></a>
                                <a href="https://www.facebook.com/alfreditullio" target="_blank" rel="noreferrer" className="social-btn"><i className="fa-brands fa-facebook-f"></i><span>Facebook</span></a>
                            </div>
                        </div>
                        <PhotoCarousel slides={hobbySlides} />
                    </div>
                </Reveal>
            </div>
        </div>
    );
}
