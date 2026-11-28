import { CloudRain, Hammer, Mountain, Sprout, Wind } from "lucide-react";
import ErwAnimatedScene from "./ErwAnimatedScene";
import styles from "./EnhancedRockWeathering.module.scss";

const processSteps = [
    {
        title: "Rock",
        description: "Certain silicate rocks, such as basalt, naturally absorb CO₂ as they weather.",
        Icon: Mountain,
    },
    {
        title: "Crushing",
        description: "The rock is ground into fine particles to accelerate the natural process.",
        Icon: Hammer,
    },
    {
        title: "Field application",
        description: "The mineral particles are spread over agricultural soil.",
        Icon: Sprout,
    },
    {
        title: "Weathering reaction",
        description: "As the particles weather, they draw down atmospheric CO₂.",
        Icon: CloudRain,
    },
    {
        title: "CO₂ drawdown",
        description: "The process converts carbon into stable minerals while releasing beneficial nutrients into the soil.",
        Icon: Wind,
    },
];

export default function EnhancedRockWeathering() {
    return (
        <section
            id="enhanced-rock-weathering"
            className={styles.section}
            aria-labelledby="erw-title"
        >
            <div className={styles.container}>
                <header className={styles.intro}>
                    <div className={styles.headingBlock}>
                        <p className={`${styles.eyebrow} ${styles.eyebrowWithIcon}`}>
                            <Mountain size={16} strokeWidth={1.6} aria-hidden="true" />
                            <span>CARBON REMOVAL PATHWAY</span>
                        </p>

                        <h2 id="erw-title" className={styles.title}>
                            What is
                            <br />
                            <span>Enhanced Rock</span>
                            <br />
                            Weathering?
                        </h2>
                    </div>

                    <div className={styles.introCopy}>
                        <p>
                            Enhanced Rock Weathering accelerates a natural geological
                            process. Certain silicate rocks — like basalt — naturally absorb
                            CO₂ from the atmosphere as they weather, a process that normally
                            takes thousands of years.
                        </p>

                        <p>
                            By grinding these rocks into fine particles and spreading them on
                            agricultural soil, ERW speeds up this reaction dramatically.
                        </p>
                    </div>
                </header>

                <div className={styles.materialScene}>
                    <div className={styles.sceneMeta}>
                        <span>GEOLOGY / MINERAL WEATHERING</span>
                    </div>

                    <div className={styles.sceneVisual}>
                        <ErwAnimatedScene />
                    </div>

                    <p className={styles.sceneCaption}>
                            MINERAL APPLICATION / CARBON WEATHERING
                    </p>
                </div>

                <div className={styles.process}>
                    <div className={styles.processHeading}>
                        <div>
                            <p className={styles.eyebrow}>THE GEOLOGICAL PROCESS</p>
                            <h3>Accelerating what nature already does.</h3>
                        </div>

                        <p className={styles.processLead}>
                            A natural process, brought into the agricultural landscape.
                        </p>
                    </div>

                    <div className={styles.steps}>
                        {processSteps.map(({ Icon, ...step }, index) => (
                            <article className={styles.step} key={step.title}>
                                <Icon className={styles.stepIcon} size={22} strokeWidth={1.5} aria-hidden="true" />

                                <div className={styles.stepBody}>
                                    <h4>{step.title}</h4>
                                    <p>{step.description}</p>
                                </div>

                                {index !== processSteps.length - 1 && (
                                    <span className={styles.stepConnector} aria-hidden="true">
                                        →
                                    </span>
                                )}
                            </article>
                        ))}
                    </div>
                </div>

                <div className={styles.outcome}>
                    <div className={styles.outcomeLabel}>
                        <span className={styles.eyebrow}>THE OUTCOME</span>
                        <span className={styles.outcomeLine} />
                    </div>

                    <div className={styles.outcomeContent}>
                        <h3>
                            Carbon drawdown.
                            <br />
                            <span>Minerals returned to the soil.</span>
                        </h3>

                        <p>
                            As the rock particles weather, they draw down atmospheric CO₂ and
                            convert it into stable minerals, while also releasing beneficial
                            nutrients into the soil — improving fertility as a byproduct of
                            carbon removal.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
