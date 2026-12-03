import { useState, useRef, useEffect } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
} from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import SiteHeader from './components/AppBar/SiteHeader.jsx';
import CodeTerminal from "./components/CodeCard/CodeTerminal";
import terminalData from "./components/CodeCard/terminalData";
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
  const heroRef = useRef(null);

  const goToSection = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let animationFrame;

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();

        // Desplazamiento relativo de la sección
        const offset = rect.top * -0.50;

        hero.style.setProperty('--parallax-y', `${offset}px`);
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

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
        <section className="hero" id="inicio" ref={heroRef}>
          <Container maxWidth="lg" className="hero-inner" sx={{ paddingTop: '100px' }}>
            <div className="hero-copy">
              <div className="eyebrow"><span /> SYSTEMS ENGINEERING · FULL-STACK DEVELOPMENT</div>
              <h1>
                Hi, I’m Dario.<br />
                I build software <span style={{ color: 'var(--gold)' }}>that makes work better.</span>
              </h1>
              <p>
                Systems Engineer with one year of experience developing web applications across
                backend and frontend, with a focus on performance, reliability, and user experience.
              </p>
              <Stack className="hero-actions" direction="row" spacing={1.5}>
                <Button
                  className="button-dark"
                  variant="contained"
                  endIcon={<NorthEastRoundedIcon sx={{ color: '#ffe877' }} />}
                  onClick={() => goToSection('proyectos')}
                >
                  View projects
                </Button>
                <Button
                  className="button-text"
                  onClick={() => goToSection('contacto')}
                >
                  Contact me
                </Button>
              </Stack>
              <div className="hero-meta">
                <span><CodeRoundedIcon fontSize="small" /> Full-stack · Web applications · UX/UI</span>
                <span>Sucre, Bolivia · Spanish (native) · English (C1)</span>
              </div>
            </div>
            <div className="hero-art">
              <CodeTerminal
                variants={terminalData}
                typingSpeed={5}
                deletingSpeed={5}
                holdDuration={5000}
              />
            </div>
          </Container>
          <div className="hero-bottom"><span>01 / 06</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="hero-gradient" id="perfil">
          <section className='about-section' maxWidth="lg">
            <div className="section-heading">
              <span className="section-index">01 — ABOUT ME</span>
              <h2>Understand the problem.<br /><em>Design the solution.</em></h2>
            </div>
            <div className="about-grid">
              <p className="about-lead">
                I’m Dario Alejandro Vildoso Flores, a Systems Engineer focused on building
                practical, reliable web applications.
              </p>
              <div className="about-detail">
                <p>
                  I have professional experience across frontend and backend development,
                  improving web services and modernizing applications. I’m especially interested
                  in UX/UI and turning requirements into clear, intuitive interfaces.
                </p>
                <div className="about-stats">
                  <div><strong>1+</strong><span>YEAR OF PROFESSIONAL EXPERIENCE</span></div>
                  <div><strong>2</strong><span>SOFTWARE DEVELOPMENT ROLES</span></div>
                  <div><strong>C1</strong><span>ENGLISH PROFICIENCY</span></div>
                </div>
              </div>
            </div>
          </section>
        </section>
        <SkillsSection />

        <ExperienceSection />

        <ProjectsSection />

        <EducationSection />

        <section className="contact-section" id="contacto">
          <Container maxWidth="lg">
            <span className="section-index">06 — CONTACT</span>
            <div className="contact-layout">
              <h2>Let’s talk about<br />your next <em>project.</em></h2>
              <div className="contact-copy">
                <p>Based in Sucre, Bolivia. Get in touch to discuss software development, application modernization, or collaboration.</p>
                <Button
                  className="contact-button"
                  variant="contained"
                  endIcon={<ArrowOutwardRoundedIcon />}
                  href="mailto:darioalejandrovildosoflores@gmail.com"
                >
                  darioalejandrovildosoflores@gmail.com
                </Button>
                <div className="social-links">
                  <a href="tel:+59168632830"><CallRoundedIcon /> +591 68632830</a>
                  <a href="https://github.com/Dario-Vildoso" target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
                  <a href="https://www.linkedin.com/in/dario-alejandro-vildoso-flores-65a32943b" target="_blank" rel="noreferrer"><WorkOutlineRoundedIcon /> LinkedIn</a>
                </div>
              </div>
            </div>
            <div className="footer-line">
              <span>© 2026 Dario Alejandro Vildoso Flores</span>
              <span>SYSTEMS ENGINEERING · WEB DEVELOPMENT · CONTINUOUS LEARNING</span>
              <a href="#inicio" onClick={(event) => { event.preventDefault(); goToSection('inicio'); }}>BACK TO TOP ↑</a>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}

export default App;