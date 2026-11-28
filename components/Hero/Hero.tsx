import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Flame,
  Layers,
  Mountain,
  Sprout,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import styles from "./Hero.module.scss";

function ProcessLane({
  label,
  tone,
  source,
  process,
  outcome,
  SourceIcon,
  ProcessIcon,
  OutcomeIcon,
}: {
  label: string;
  tone: "biochar" | "weathering";
  source: string;
  process: string;
  outcome: string;
  SourceIcon: LucideIcon;
  ProcessIcon: LucideIcon;
  OutcomeIcon: LucideIcon;
}) {
  return (
    <article className={`${styles.pathway} ${styles[tone]}`} data-pathway-row>
      <div className={styles.pathwayHeading}>
        <span>{label}</span>
      </div>

      <div className={styles.processFlow}>
        <div className={styles.processNode}>
          <SourceIcon size={21} strokeWidth={1.6} aria-hidden="true" />
          <span>{source}</span>
        </div>
        <ArrowRight className={styles.flowArrow} size={16} aria-hidden="true" data-process-arrow />
        <div className={styles.processNode}>
          <ProcessIcon size={21} strokeWidth={1.6} aria-hidden="true" />
          <span>{process}</span>
        </div>
        <ArrowRight className={styles.flowArrow} size={16} aria-hidden="true" data-process-arrow />
        <div className={`${styles.processNode} ${styles.processOutcome}`}>
          <OutcomeIcon size={21} strokeWidth={1.6} aria-hidden="true" />
          <span>{outcome}</span>
        </div>
      </div>
    </article>
  );
}

function WorkDiagram() {
  return (
    <div className={styles.visualFrame} data-work-artwork>
      <div className={styles.visualHeader}>
        <span>CARBON REMOVAL PATHWAYS</span>
        <span>ACRES / FIELD SYSTEMS</span>
      </div>

      <div className={styles.pathways}>
        <ProcessLane
          label="Distributed Biochar"
          tone="biochar"
          source="Crop residue"
          process="Pyrolysis"
          outcome="Biochar"
          SourceIcon={Wheat}
          ProcessIcon={Flame}
          OutcomeIcon={Layers}
        />
        <ProcessLane
          label="Enhanced Rock Weathering"
          tone="weathering"
          source="Silicate rock"
          process="Crushing"
          outcome="Field application"
          SourceIcon={Mountain}
          ProcessIcon={Layers}
          OutcomeIcon={Sprout}
        />
      </div>

      <div className={styles.convergence} aria-hidden="true">
        <span />
        <ArrowDown size={20} strokeWidth={1.5} aria-hidden="true" data-soil-flow />
        <span />
      </div>

      <div className={styles.fieldSystem} data-field-system>
        <div className={styles.fieldIllustration} aria-hidden="true">
          <Sprout size={45} strokeWidth={1.25} aria-hidden="true" data-field-plant />
          <span className={`${styles.carbonParticle} ${styles.carbonOne}`} data-carbon-particle>
            C
          </span>
          <span className={`${styles.carbonParticle} ${styles.carbonTwo}`} data-carbon-particle>
            C
          </span>
          <span className={`${styles.carbonParticle} ${styles.carbonThree}`} data-carbon-particle>
            C
          </span>
          <span className={styles.rootLine} />
          <span className={styles.soilLine} />
        </div>

        <div className={styles.fieldCopy}>
          <span className={styles.fieldLabel}>AGRICULTURAL SOIL</span>
          <h2>Carbon removal, connected to the field.</h2>
          <div className={styles.outcomes}>
            <span>Carbon storage</span>
            <span>Soil value</span>
          </div>
        </div>
      </div>

      <p className={styles.visualCaption} data-work-caption>
        Material pathways meet in agricultural soil
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-scroll-hero>
      <div className={styles.inner}>
        <div className={styles.content} data-hero-copy>
          <p className={styles.eyebrow}>CARBON / NATURE / FUTURE</p>
          <h1 id="hero-title">
            Turning Carbon Into a New Source of Value for Indian Agriculture
          </h1>
          <p className={styles.supportingCopy}>
            ACRES helps industries meet climate commitments and farmers build
            resilient, income-generating soil through Distributed Biochar and
            Enhanced Rock Weathering.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/#contact">
              Partner With Us
            </Link>
            <Link className={styles.secondaryAction} href="/projects">
              See Our Impact
            </Link>
          </div>
        </div>
        <WorkDiagram />
      </div>
    </section>
  );
}
