"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
    Handshake,
    Wheat,
    Factory,
    Microscope,
    BadgeCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HowWeWork.module.scss";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        title: "Farmer Engagement",
        description:
            "Onboarding and educating farming communities in target regions.",
        Icon: Handshake,
        image: "/assets/how-we-work/illustrations/farmer-engagement-engraving.webp",
        imageWidth: 1200,
        imageHeight: 776,
        imageAlt:
            "A farmer and field adviser reviewing a tablet together beside crops.",
    },
    {
        title: "Feedstock / Rock Sourcing",
        description:
            "Sourcing agricultural residue for biochar or silicate rock for Enhanced Rock Weathering.",
        Icon: Wheat,
        image: "/assets/how-we-work/illustrations/feedstock-rock-engraving.webp",
        imageWidth: 1200,
        imageHeight: 607,
        imageAlt:
            "A bundle of crop stalks arranged beside silicate rocks.",
    },
    {
        title: "Production / Application",
        description:
            "Pyrolysis processing for biochar, or rock grinding and field application for ERW.",
        Icon: Factory,
        image: "/assets/how-we-work/illustrations/pyrolysis-reactor-engraving.webp",
        imageWidth: 1200,
        imageHeight: 613,
        imageAlt:
            "A pyrolysis reactor with crop residue entering and biochar leaving the machine.",
    },
    {
        title: "Monitoring, Reporting & Verification",
        description:
            "Measuring and verifying carbon sequestration outcomes.",
        Icon: Microscope,
        image: "/assets/how-we-work/illustrations/field-monitoring-engraving.webp",
        imageWidth: 1200,
        imageHeight: 808,
        imageAlt:
            "A field researcher taking a soil sample beside a measurement instrument and crops.",
    },
    {
        title: "Carbon Credit Issuance",
        description:
            "Verified credits generated and sold, with revenue shared back to farmers.",
        Icon: BadgeCheck,
        image: "/assets/how-we-work/illustrations/carbon-credit-engraving.webp",
        imageWidth: 1200,
        imageHeight: 799,
        imageAlt:
            "An unmarked certificate and open ledger beside a crop field.",
    },
];

export default function HowWeWork() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const context = gsap.context(() => {
            gsap.fromTo(
                "[data-reveal='header']",
                { y: 30, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 75%",
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                "[data-reveal='step']",
                { y: 25, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: "[data-reveal='steps']",
                        start: "top 85%",
                        once: true,
                    },
                }
            );
        }, section);

        return () => context.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="how-we-work"
            className={styles.section}
            aria-labelledby="how-we-work-title"
        >
            <div className={styles.container}>
                <header className={styles.header} data-reveal="header">
                    <div className={styles.headingGroup}>
                        <p className={styles.eyebrow}>OUR APPROACH</p>

                        <h2 id="how-we-work-title">
                            How We
                            <br />
                            <span>Work</span>
                        </h2>
                    </div>

                    <p className={styles.intro}>
                        From working with farming communities to measuring carbon removal
                        outcomes, every stage connects climate action with agricultural
                        value.
                    </p>
                </header>

                <p className={styles.placeholderNotice}>
                    Suggested methodology — the actual steps and terminology are pending confirmation by ACRES.
                </p>

                <div className={styles.steps} data-reveal="steps">
                    {steps.map(({ title, description, Icon, image, imageWidth, imageHeight, imageAlt }) => (
                        <article
                            className={styles.step}
                            key={title}
                            data-reveal="step"
                        >
                            <figure className={styles.artwork}>
                                <span className={styles.artworkGrid} aria-hidden="true" />
                                <span className={styles.artworkMarks} aria-hidden="true" />
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    width={imageWidth}
                                    height={imageHeight}
                                    sizes="(max-width: 700px) 100vw, (max-width: 1000px) 33vw, 20vw"
                                />
                            </figure>

                            <div className={styles.stepIcon} aria-hidden="true">
                                <Icon size={27} strokeWidth={1.5} />
                            </div>

                            <h3>{title}</h3>

                            <p>{description}</p>
                        </article>
                    ))}
                </div>

                <footer className={styles.footer}>
                    <span className={styles.footerAccent} />
                    <p>
                        A connected approach to carbon removal and agricultural resilience.
                    </p>
                </footer>
            </div>
        </section>
    );
}
