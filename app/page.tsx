import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import HeroScrollTransition from "@/components/Hero/HeroScrollTransition";
import Background from "../components/Background/Background";
import WhatWeDo from "@/components/WhatWeDo/WhatWeDo";
import Biochar from "@/components/Biochar/Biochar";
import EnhancedRockWeathering from "@/components/EnhancedRockWeathering/EnhancedRockWeathering";
import VisionMission from "@/components/VisionMission/VisionMission";
import HowWeWork from "@/components/HowWeWork/HowWeWork";
import ProjectsPreview from "@/components/ProjectsPreview/ProjectsPreview";
import ClosingSection from "@/components/ClosingSection/ClosingSection";
import PlatformOverview from "@/components/PlatformOverview/PlatformOverview";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HeroScrollTransition />
        <Background />
        <WhatWeDo />
        <Biochar />
        <EnhancedRockWeathering />
        <VisionMission />
        <HowWeWork />
        <PlatformOverview />
        <ProjectsPreview />
        <ClosingSection />
      </main>
    </>
  );
}
