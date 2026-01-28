import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/sections/hero";

const ShowcaseSection = lazy(() => import("./components/sections/showcaseSection"));
const LogoSection = lazy(() => import("./components/LogoSection"));
const FeatureCards = lazy(() => import("./components/sections/FeatureCards"));
const ExperienceSection = lazy(() => import("./components/sections/ExperienceSection"));
const TechStack = lazy(() => import("./components/sections/TechStack"));
const Testmonials = lazy(() => import("./components/sections/Testmonials"));
import Contact from "./components/sections/Contact";
const Footer = lazy(() => import("./components/sections/Footer"));
function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
        <ShowcaseSection />
        <LogoSection />
        <FeatureCards />
        <ExperienceSection />
        <TechStack />
        <Testmonials />
        
      </Suspense>
      <Contact />
        <Footer />
    </>
  );
}

export default App;
