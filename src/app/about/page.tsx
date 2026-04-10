import { AboutHeroSection } from "@/components/sections/about-hero-section";
import { QASection } from "@/components/sections/qa-section";
import { VisualGallerySection } from "@/components/sections/visual-gallery-section";
import { AppShell } from "@/components/shell/app-shell";
import { Footer } from "@/components/ui/footer";
import { NavBar } from "@/components/ui/nav-bar";

export default function AboutPage() {
  return (
    <AppShell>
      <NavBar />
      <main id="main-content">
        <AboutHeroSection />
        <VisualGallerySection />
        <QASection />
      </main>
      <Footer />
    </AppShell>
  );
}
