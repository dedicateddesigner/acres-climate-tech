"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProjectsPreview.module.scss";

const layers = [
    { name: "birds", source: "/assets/project-layers/birds.webp", width: 700, height: 233, depth: -5, preload: false },
    { name: "tree", source: "/assets/project-layers/tree.webp", width: 700, height: 631, depth: -3, preload: false },
    { name: "sunflowers", source: "/assets/project-layers/sunflowers.webp", width: 700, height: 637, depth: -2, preload: false },
    { name: "cropRows", source: "/assets/project-layers/crop-rows.webp", width: 1800, height: 600, depth: 2, preload: true },
    { name: "soil", source: "/assets/project-layers/soil-roots.webp", width: 1800, height: 600, depth: 5, preload: true },
    { name: "tractor", source: "/assets/project-layers/tractor.webp", width: 1000, height: 426, depth: -4, preload: false },
];

const layerStyles: Record<(typeof layers)[number]["name"], string> = {
    birds: styles.birds,
    tree: styles.tree,
    sunflowers: styles.sunflowers,
    cropRows: styles.cropRows,
    soil: styles.soil,
    tractor: styles.tractor,
};

export default function ProjectParallaxScene() {
    const sceneRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const scene = sceneRef.current;
        if (!scene) return;

        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.utils.toArray<HTMLElement>("[data-project-depth]", scene).forEach((layer) => {
                gsap.to(layer, {
                    yPercent: Number(layer.dataset.projectDepth),
                    ease: "none",
                    scrollTrigger: {
                        trigger: scene,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.15,
                    },
                });
            });
        });

        return () => media.revert();
    }, []);

    return (
        <div className={styles.illustrationScene} ref={sceneRef} aria-hidden="true">
            <div className={`${styles.sceneGrid} ${styles.gridUpper}`} data-project-depth="-1" />
            <div className={`${styles.sceneGrid} ${styles.gridLower}`} data-project-depth="3" />
            <div className={styles.yellowMarks}><i /><i /><i /></div>

            {layers.map(({ name, source, width, height, depth, preload }) => (
                <Image
                    key={name}
                    className={`${styles.artLayer} ${layerStyles[name]}`}
                    src={source}
                    alt=""
                    width={width}
                    height={height}
                    data-project-depth={depth}
                    preload={preload}
                    sizes="(max-width: 700px) 100vw, 60vw"
                />
            ))}
        </div>
    );
}
