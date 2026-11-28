"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./EnhancedRockWeathering.module.scss";

const labels = [
    { number: "1.", text: "Atmospheric CO₂", className: styles.labelAtmosphere },
    { number: "2.", text: "Alkaline Minerals", className: styles.labelMinerals },
    { number: "3.", text: "Natural Weathering Reactions", className: styles.labelWeathering },
    { number: "4.", text: "Dissolved Bicarbonate", className: styles.labelBicarbonate },
    { number: "5.", text: "Stored in the Ocean", className: styles.labelOcean },
];

export default function ErwAnimatedScene() {
    const sceneRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const scene = sceneRef.current;
        if (!scene) return;

        const context = gsap.context(() => {
            const motion = gsap.matchMedia();

            motion.add("(prefers-reduced-motion: no-preference)", () => {
                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: scene,
                        start: "top 72%",
                        once: true,
                    },
                });

                timeline
                    .fromTo(`.${styles.layerField}`, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" })
                    .fromTo(`.${styles.layerOcean}`, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" }, "-=0.35")
                    .fromTo(`.${styles.layerRocks}`, { autoAlpha: 0, y: -16, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "power2.out" }, "-=0.2")
                    .fromTo(`.${styles.weatheringLine}`, { strokeDashoffset: 440, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1, stagger: 0.08, ease: "power1.out" }, "-=0.2")
                    .fromTo(`.${styles.layerArrows}`, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.65, ease: "power2.out" }, "-=0.5")
                    .fromTo(`.${styles.sceneLabel}`, { autoAlpha: 0, y: 5 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.08, ease: "power1.out" }, "-=0.2");

                const parallaxLayers = [
                    { selector: `.${styles.layerField}`, yPercent: -3 },
                    { selector: `.${styles.layerOcean}`, yPercent: -11 },
                    { selector: `.${styles.layerRocks}`, yPercent: 8 },
                    { selector: `.${styles.layerArrows}`, yPercent: -7 },
                    { selector: `.${styles.weatheringWaves}`, yPercent: -5 },
                ];

                parallaxLayers.forEach(({ selector, yPercent }) => {
                    gsap.to(selector, {
                        yPercent,
                        ease: "none",
                        scrollTrigger: {
                            trigger: scene,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.1,
                        },
                    });
                });

                return () => {
                    timeline.scrollTrigger?.kill();
                };
            });

            return () => motion.revert();
        }, scene);

        return () => context.revert();
    }, []);

    return (
        <div
            ref={sceneRef}
            className={styles.animatedScene}
            role="group"
            aria-label="Enhanced rock weathering: atmospheric carbon dioxide reacts with alkaline minerals on farmland, forms dissolved bicarbonate, and is stored in the ocean."
        >
            <div className={`${styles.gridOverlay} ${styles.sceneLayer}`} aria-hidden="true" />
            <div className={`${styles.yellowMarks} ${styles.sceneLayer}`} aria-hidden="true"><i /><i /><i /></div>

            <Image className={`${styles.layerImage} ${styles.layerField} ${styles.sceneLayer}`} src="/assets/erw-layers/01-field-tractor.png" alt="" width={1920} height={819} sizes="(max-width: 700px) 100vw, 80vw" priority />
            <Image className={`${styles.layerImage} ${styles.layerOcean} ${styles.sceneLayer}`} src="/assets/erw-layers/04-ocean-water.png" alt="" width={2149} height={732} sizes="(max-width: 700px) 75vw, 55vw" />
            <Image className={`${styles.layerImage} ${styles.layerRocks} ${styles.sceneLayer}`} src="/assets/erw-layers/02-silicate-rocks.png" alt="" width={1774} height={887} sizes="(max-width: 700px) 50vw, 28vw" />

            <svg className={`${styles.weatheringWaves} ${styles.sceneLayer}`} viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
                <path className={styles.weatheringLine} d="M510 312 C555 292 582 319 620 307 S690 287 730 307 S805 329 855 310 S915 302 950 314" />
                <path className={styles.weatheringLine} d="M510 324 C555 304 582 331 620 319 S690 299 730 319 S805 341 855 322 S915 314 950 326" />
                <path className={styles.weatheringLine} d="M510 336 C555 316 582 343 620 331 S690 311 730 331 S805 353 855 334 S915 326 950 338" />
            </svg>

            <Image className={`${styles.layerImage} ${styles.layerArrows} ${styles.sceneLayer}`} src="/assets/erw-layers/03-atmospheric-arrows.png" alt="" width={1262} height={1246} sizes="(max-width: 700px) 36vw, 19vw" />

            <ol className={styles.sceneLabels}>
                {labels.map((label) => (
                    <li key={label.number} className={`${styles.sceneLabel} ${label.className}`}>
                        <span>{label.number}</span> {label.text}
                    </li>
                ))}
            </ol>
        </div>
    );
}
