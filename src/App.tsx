import { useEffect, useState } from 'react';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import Hero from './components/Hero';
import AboutAndServices from './components/AboutAndServices';
import Portfolio from './components/Portfolio';
import ProjectModal from './components/ProjectModal';
import ProcessAndWhy from './components/ProcessAndWhy';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/projects';
import { getAdjacentProjectId } from './utils/ori';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const selectedProject: PortfolioProject | null =
    selectedProjectId
      ? PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) ?? null
      : null;

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActiveSection = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }
      const marker = 180;
      let current = '';
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= marker) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const nextId = getAdjacentProjectId(
      PORTFOLIO_PROJECTS,
      selectedProjectId,
      direction
    );
    if (nextId) {
      setSelectedProjectId(nextId);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#161616]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[6px] focus:bg-[#161616] focus:px-4 focus:py-2 focus:text-[#FAF8F3]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <AboutAndServices />
        <Portfolio
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />
        <ProcessAndWhy />
        <Pricing />
        <Contact />
      </main>

      <Footer />
      <MobileStickyBar />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
      />
    </div>
  );
}
