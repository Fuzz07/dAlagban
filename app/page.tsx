import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import GlowCursor from "./components/GlowCursor";
import HeroStage from "./components/HeroStage";
import MusicPlayer from "./components/MusicPlayer";
import Preloader from "./components/Preloader";
import PointerDepth from "./components/PointerDepth";
import ProjectsSection from "./components/ProjectsSection";
import ScrollAnimator from "./components/ScrollAnimator";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import SkillsSection from "./components/SkillsSection";
import WebGLGallery from "./components/WebGLGallery";

export default function Home() {
  return (
    <>
      <Preloader />
      <GlowCursor />
      <SiteHeader />
      <main>
        <HeroStage />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <WebGLGallery />
        <ContactSection />
      </main>
      <SiteFooter />
      <MusicPlayer />
      <PointerDepth />
      <ScrollAnimator />
    </>
  );
}
