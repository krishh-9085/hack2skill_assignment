import { lazy, Suspense } from "react";
import GlobalBackground from "./components/layout/GlobalBackground";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import SmoothScroll from "./components/providers/SmoothScroll";

const AboutSection = lazy(() => import("./components/sections/AboutSection"));
const HowToParticipate = lazy(() => import("./components/sections/HowToParticipate"));
const Challenges = lazy(() => import("./components/sections/Challenges"));
const Timeline = lazy(() => import("./components/sections/Timeline"));
const WhatIsHackathon = lazy(() => import("./components/sections/WhatIsHackathon"));
const WhyParticipate = lazy(() => import("./components/sections/WhyParticipate"));
const Rewards = lazy(() => import("./components/sections/Rewards"));
const FAQ = lazy(() => import("./components/sections/FAQ"));

const SectionLoader = () => (
  <div className="h-24 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-white/10 border-t-[#9b5cff] rounded-full animate-spin" />
  </div>
);

export default function App() {
  return (
    <>
      <GlobalBackground />
      <SmoothScroll>
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<SectionLoader />}>
            <AboutSection />
            <HowToParticipate />
            <Challenges />
            <Timeline />
            <WhatIsHackathon/>
            <WhyParticipate />
            <Rewards />
            <FAQ />
          </Suspense>
        </main>
      </SmoothScroll>
    </>
  )
}

