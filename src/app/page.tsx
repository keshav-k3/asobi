import Hero from '@/components/hero/Hero';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import SkillsSection from '@/components/skills/SkillsSection';
import AboutSection from '@/components/about/AboutSection';
import ContactSection from '@/components/contact/ContactSection';

export default function Home() {
  return (
    <main>
      <section id="home">
        <Hero />
      </section>
      <section id="projects">
        <ProjectsGallery />
      </section>
      <section id="skills">
        <SkillsSection />
      </section>
      <section id="about">
        <AboutSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </main>
  );
}
