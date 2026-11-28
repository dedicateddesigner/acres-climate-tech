"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScrollTransition() {
    useEffect(() => {
        const hero = document.querySelector<HTMLElement>("[data-scroll-hero]");
        const copy = hero?.querySelector<HTMLElement>("[data-hero-copy]");
        const artwork = hero?.querySelector<HTMLElement>("[data-work-artwork]");
        const landscape = document.querySelector<HTMLElement>("[data-background-artwork]");

        if (!hero || !copy || !artwork || !landscape) return;

        const pathways = artwork.querySelectorAll<HTMLElement>("[data-pathway-row]");
        const fieldSystem = artwork.querySelector<HTMLElement>("[data-field-system]");
        const carbonParticles = artwork.querySelectorAll<HTMLElement>("[data-carbon-particle]");
        const processArrows = artwork.querySelectorAll<SVGElement>("[data-process-arrow]");
        const soilFlow = artwork.querySelector<SVGElement>("[data-soil-flow]");
        const fieldPlant = artwork.querySelector<SVGElement>("[data-field-plant]");
        const caption = artwork.querySelector<HTMLElement>("[data-work-caption]");
        const media = gsap.matchMedia();

        const context = gsap.context(() => {
            media.add("(prefers-reduced-motion: no-preference)", () => {
                const diagram = gsap.timeline({
                    defaults: { ease: "power2.out" },
                });

                diagram.fromTo(
                    pathways,
                    { y: 14, autoAlpha: 0 },
                    { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.16 }
                );

                if (fieldSystem) {
                    diagram.fromTo(
                        fieldSystem,
                        { y: 12, autoAlpha: 0 },
                        { y: 0, autoAlpha: 1, duration: 0.55 },
                        "-=0.2"
                    );
                }

                if (carbonParticles.length) {
                    diagram.fromTo(
                        carbonParticles,
                        { y: -12, autoAlpha: 0 },
                        { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.1 },
                        "-=0.15"
                    );
                }

                if (caption) {
                    diagram.fromTo(
                        caption,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: 0.35 },
                        "-=0.1"
                    );
                }

                const loopTrigger = () => ({
                    trigger: artwork,
                    start: "top bottom",
                    end: "bottom top",
                    toggleActions: "play pause resume pause",
                    invalidateOnRefresh: true,
                });

                if (processArrows.length) {
                    gsap.fromTo(
                        processArrows,
                        { x: -1, autoAlpha: 0.45 },
                        {
                            x: 1,
                            autoAlpha: 1,
                            duration: 0.7,
                            stagger: 0.16,
                            repeat: -1,
                            repeatDelay: 0.55,
                            yoyo: true,
                            ease: "sine.inOut",
                            scrollTrigger: loopTrigger(),
                        }
                    );
                }

                if (soilFlow) {
                    gsap.fromTo(
                        soilFlow,
                        { y: -1, autoAlpha: 0.55 },
                        {
                            y: 2,
                            autoAlpha: 1,
                            duration: 1.1,
                            repeat: -1,
                            yoyo: true,
                            ease: "sine.inOut",
                            scrollTrigger: loopTrigger(),
                        }
                    );
                }

                if (carbonParticles.length) {
                    gsap.to(carbonParticles, {
                        y: -2,
                        scale: 1.04,
                        duration: 1.4,
                        stagger: 0.16,
                        delay: 1.8,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        scrollTrigger: loopTrigger(),
                    });
                }

                if (fieldPlant) {
                    gsap.fromTo(
                        fieldPlant,
                        { rotation: -1 },
                        {
                            rotation: 1,
                            transformOrigin: "50% 95%",
                            duration: 2.2,
                            repeat: -1,
                            yoyo: true,
                            ease: "sine.inOut",
                            scrollTrigger: loopTrigger(),
                        }
                    );
                }

                gsap.fromTo(
                    copy,
                    { y: 0, autoAlpha: 1 },
                    {
                        y: -42,
                        autoAlpha: 0.2,
                        ease: "none",
                        scrollTrigger: {
                            trigger: hero,
                            start: "top top",
                            end: "bottom top",
                            scrub: 0.65,
                            invalidateOnRefresh: true,
                        },
                    }
                );

                gsap.fromTo(
                    artwork,
                    { y: 0, scale: 1, autoAlpha: 1 },
                    {
                        y: -32,
                        scale: 0.96,
                        autoAlpha: 0,
                        transformOrigin: "50% 50%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: hero,
                            start: "top top",
                            end: "bottom top",
                            scrub: 0.65,
                            invalidateOnRefresh: true,
                        },
                    }
                );

                gsap.fromTo(
                    landscape,
                    { clipPath: "inset(10% 0 10% 0)", scale: 0.985 },
                    {
                        clipPath: "inset(0% 0 0% 0)",
                        scale: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: landscape,
                            start: "top bottom",
                            end: "top 30%",
                            scrub: 0.65,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            });
        }, hero);

        let active = true;
        const refresh = () => {
            if (active) ScrollTrigger.refresh();
        };

        requestAnimationFrame(refresh);
        document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh, { once: true });

        return () => {
            active = false;
            window.removeEventListener("load", refresh);
            media.revert();
            context.revert();
        };
    }, []);

    return null;
}
