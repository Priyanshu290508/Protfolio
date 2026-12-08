import { useCallback, useEffect, useState } from "react";
import { useScroll } from "motion/react";
import { SECTION_DOCK_ITEMS, type ProjectItem } from "@/data/portfolio";
import {
  FloatingBottomDock,
  TopBreadcrumbBar,
  useUiSound,
} from "@/components/ui/architectural-chrome";
import { HeyHeroSection } from "@/components/sections/HeyHeroSection";
import { NotebookIntroSection } from "@/components/sections/NotebookIntroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactFooterSection } from "@/components/sections/ContactFooterSection";

const ALL_SECTION_META = [
  ...SECTION_DOCK_ITEMS,
  { id: "contact", index: "07", label: "Contact", crumbLabel: "07 Contact" },
] as const;

export function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>("hey");
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null
  );
  const [focusedProjectId, setFocusedProjectId] = useState<string | null>(null);
  const [scrollFraction, setScrollFraction] = useState(0);

  const { scrollYProgress } = useScroll();
  const { soundOn, toggleSound, playClick } = useUiSound();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setScrollFraction(latest);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Track active section in viewport for Breadcrumb bar & Floating Dock
  useEffect(() => {
    const elements = ALL_SECTION_META.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveSectionId(sectionId);
    if (sectionId === "hey") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectHeroProject = useCallback((projectId: string) => {
    setActiveSectionId("projects");
    setFocusedProjectId(projectId);
    const el =
      document.getElementById(`project-${projectId}`) ??
      document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      setFocusedProjectId((current) =>
        current === projectId ? null : current
      );
    }, 2200);
  }, []);

  const currentMeta =
    ALL_SECTION_META.find((item) => item.id === activeSectionId) ??
    ALL_SECTION_META[0];

  // When on Contact (07), keep Dock's 06 Journey tab highlighted while showing 07 index in the meter
  const dockActiveId =
    activeSectionId === "contact" ? "journey" : activeSectionId;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F3EEE3] text-[#111111]">
      <TopBreadcrumbBar
        active={{
          sectionId: currentMeta.id,
          sectionLabel: currentMeta.crumbLabel,
          projectTitle: inspectedProject?.title ?? null,
        }}
        onNavigate={navigateToSection}
        onClearProject={() => setInspectedProject(null)}
      />

      <main>
        {/* Section 1: Architectural Collage Hero */}
        <HeyHeroSection
          onNavigate={navigateToSection}
          onSelectProject={handleSelectHeroProject}
        />

        {/* Section 2: Preserved Notebook Page (Exact 2nd-page slot) */}
        <NotebookIntroSection onNavigateSection={navigateToSection} />

        {/* Section 3: 02 PROJECTS — Bento Showcase */}
        <ProjectsSection
          inspectedProject={inspectedProject}
          focusedProjectId={focusedProjectId}
          onInspectProject={setInspectedProject}
        />

        {/* Section 4: 03 HOW I WORK — Dark Band + 3D Isometric Stack */}
        <HowIWorkSection />

        {/* Section 5: 04 SKILLS — Split Capability Cards & Linked Skill List */}
        <SkillsSection />

        {/* Section 6: 05 JOURNEY — Milestones, Portrait & Marquee */}
        <JourneySection onNavigate={navigateToSection} />
      </main>

      {/* Section 7: 06 CONTACT & Monumental Glowing Footer */}
      <ContactFooterSection />

      {/* Persistent Floating Bottom Dock */}
      <FloatingBottomDock
        activeId={dockActiveId}
        activeIndexDisplay={currentMeta.index}
        scrollProgress={scrollFraction}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        onNavigate={navigateToSection}
        onPlayClick={playClick}
      />
    </div>
  );
}

export default App;
