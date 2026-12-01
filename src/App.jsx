import { useState } from 'react';
import SiteHeader from './components/AppBar/SiteHeader.jsx';
import HomeSection from './components/Home/HomeSection.jsx';
import AboutSection from './components/About/AboutSection.jsx';
import ContactSection from './components/Contact/ContactSection.jsx';
import EducationSection from './components/Education/EducationSection.jsx';
import ExperienceSection from './components/Experience/ExperienceSection.jsx';
import SkillsSection from './components/Skills/SkillsSection.jsx';
import ProjectsSection from './components/Projects/ProjectsSection.jsx';

const navigation = [
  { label: 'Home', id: 'inicio' },
  { label: 'About', id: 'perfil' },
  { label: 'Skills', id: 'habilidades' },
  { label: 'Experience', id: 'experiencia' },
  { label: 'Projects', id: 'proyectos' },
  { label: 'Education', id: 'formacion' },
  { label: 'Contact', id: 'contacto' },
];

function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  const goToSection = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SiteHeader
        activeSection={activeSection}
        navigation={navigation}
        onNavigate={goToSection}
        menuOpen={menuOpen}
        onMenuOpen={() => setMenuOpen(true)}
        onMenuClose={() => setMenuOpen(false)}
      />

      <main>
        <HomeSection onNavigate={goToSection} />
        <AboutSection />
        <SkillsSection />

        <ExperienceSection />

        <ProjectsSection />

        <EducationSection />

        <ContactSection onNavigate={goToSection} />
      </main>
    </>
  );
}

export default App;