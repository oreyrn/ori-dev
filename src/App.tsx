import { useEffect, useState } from 'react';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import Hero from './components/Hero';
import AboutAndServices from './components/AboutAndServices';
import Portfolio from './components/Portfolio';
import ProjectModal from './components/ProjectModal';
import ProcessAndWhy from './components/ProcessAndWhy';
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

    const handleScrollTop = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    window.addEventListener('scroll', handleScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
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
