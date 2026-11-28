import Link from "next/link";
import Image from "next/image";
import {
    Boxes,
    ChartNoAxesCombined,
    MapPinned,
    ScanSearch,
    Workflow,
} from "lucide-react";
import styles from "./PlatformOverview.module.scss";

const capabilities = [
    {
        title: "NCS Origination",
        description: "Opportunity mapping, derisking and screening, assetization and digital twins.",
        Icon: MapPinned,
    },
    {
        title: "Digital MRV",
        description: "Data-backed quantification, dynamic baselines and monitoring.",
        Icon: ScanSearch,
    },
    {
        title: "Hyperlocal Data & Models",
        description: "AI and machine-learning models, blockchain and behavioural analytics.",
        Icon: ChartNoAxesCombined,
    },
    {
        title: "Supply Aggregation",
        description: "Geospatial AI and hyperlocal feedstock intelligence.",
        Icon: Boxes,
    },
    {
        title: "Embedded Workflows",
        description: "Operational process modelling and optimisation.",
        Icon: Workflow,
    },
];

const recognitions: Array<{
    name: string;
    href?: string;
    logoSrc?: string;
    logoOnDark?: boolean;
}> = [
    {
        name: "Climate Collective",
        href: "https://climateaccelerator.org/portfolio/",
        logoSrc: "https://climateaccelerator.org/wp-content/uploads/2023/01/CCF-logo-2-1024x661.png",
    },
    {
        name: "Third Derivative",
        href: "https://www.third-derivative.org/",
        logoSrc: "https://www.third-derivative.org/hs-fs/hubfs/Atomic_Third_Derivative/logos/logo-white.png?name=logo-white.png&width=300",
        logoOnDark: true,
    },
    { name: "AI for Climate Accelerator" },
];

export default function PlatformOverview() {
    return (
        <section className={styles.section} id="acres-tech" aria-labelledby="platform-title">
            <div className={styles.container}>
                <header className={styles.header}>
                    <div>
                        <p className={styles.eyebrow}>ACRES TECH</p>
                        <h2 id="platform-title">Technology that helps climate solutions scale.</h2>
                    </div>
                    <p className={styles.intro}>
                        ACRES Tech brings data-powered origination and robust
                        quantification to nature-based climate solutions, supporting
                        deployment at scale.
                    </p>
                </header>

                <div className={styles.capabilities}>
                    {capabilities.map(({ Icon, ...capability }) => (
                        <article className={styles.capability} key={capability.title}>
                            <Icon className={styles.capabilityIcon} size={24} strokeWidth={1.5} aria-hidden="true" />
                            <h3>{capability.title}</h3>
                            <p>{capability.description}</p>
                        </article>
                    ))}
                </div>

                <div className={styles.ambition}>
                    <p className={styles.eyebrow}>2030 AMBITION</p>
                    <p className={styles.ambitionText}>
                        Enable Natural Climate Solutions deployment to restore
                        <strong> 1 million hectares </strong>
                        of natural ecosystems by 2030.
                    </p>
                </div>

                <div className={styles.recognitions}>
                    <h3 id="recognitions-title" className={styles.recognitionTitle}>
                        Recognitions
                    </h3>
                    <ul className={styles.recognitionList}>
                        {recognitions.map((recognition) => (
                            <li key={recognition.name}>
                                {recognition.href && recognition.logoSrc ? (
                                    <Link
                                        href={recognition.href}
                                        className={`${styles.recognitionLogo} ${recognition.logoOnDark ? styles.recognitionLogoDark : ""}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <Image
                                            src={recognition.logoSrc}
                                            alt={`${recognition.name} logo`}
                                            fill
                                            unoptimized
                                            sizes="(max-width: 700px) 70vw, 15rem"
                                        />
                                    </Link>
                                ) : (
                                    <span>{recognition.name}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
