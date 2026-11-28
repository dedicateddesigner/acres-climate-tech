
import Link from "next/link";
import ProjectParallaxScene from "./ProjectParallaxScene";
import styles from "./ProjectsPreview.module.scss";

export default function ProjectsPreview() {
    return (
        <section className={styles.section} aria-labelledby="projects-title">
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <p className={styles.eyebrow}>FROM THE FIELD</p>
                        <h2 id="projects-title">
                            Climate action,
                            <br />
                            <span>taking shape.</span>
                        </h2>
                    </div>

                    <div className={styles.intro}>
                        <p>
                            Discover how carbon removal pathways can connect agricultural
                            communities, healthier soils and climate action.
                        </p>
                        <Link href="/projects" className={styles.link}>
                            Explore our projects <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </div>

                <div className={styles.featureMeta}>
                    <span>PROJECT PORTFOLIO</span>
                    <span>ACRES / FIELD SYSTEMS</span>
                </div>

                <Link href="/projects" className={styles.feature}>
                    <div className={styles.image}>
                        <ProjectParallaxScene />
                    </div>

                    <div className={styles.featureContent}>
                        <div className={styles.featureBottom}>
                            <div>
                                <h3>Building a carbon-removal ecosystem</h3>
                                <p>
                                    Project stories, field locations and measured outcomes will be
                                    added when confirmed information is available.
                                </p>
                            </div>
                            <span className={styles.arrow} aria-hidden="true">↗</span>
                        </div>
                    </div>
                </Link>

                <p className={styles.disclaimer}>
                    Illustrative preview. Project-specific information is forthcoming.
                </p>
            </div>
        </section>
    );
}
