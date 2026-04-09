import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { AppShell } from "@/components/shell/app-shell";
import { Footer } from "@/components/ui/footer";
import { HeroSection } from "@/components/hero/hero-section";
import { NavBar } from "@/components/ui/nav-bar";

export default function HomePage() {
  return (
    <AppShell>
      <NavBar />
      <main id="main-content">
        <HeroSection />
        <FeaturedProjectsSection />
      </main>
      <Footer />
    </AppShell>
  );
}
