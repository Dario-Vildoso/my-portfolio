import { useEffect } from 'react';
import { Button, Container, Stack } from '@mui/material';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import CodeTerminal from '../CodeCard/CodeTerminal.jsx';
import terminalData from '../CodeCard/terminalData.js';
import useSectionMount from '../../hooks/useSectionMount.js';
import './home.css';

export default function HomeSection({ onNavigate }) {
  const {
    isMounted,
    sectionRef: heroRef,
    sectionStyle,
  } = useSectionMount({ desktopHeight: 610, mobileHeight: 950 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let animationFrame;

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const offset = rect.top * -0.5;

        hero.style.setProperty('--parallax-y', `${offset}px`);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="hero" id="inicio" ref={heroRef} style={sectionStyle}>
      {isMounted && (
        <Container maxWidth="lg" className="hero-inner section-reveal" sx={{ paddingTop: '100px' }}>
          <div className="hero-copy section-reveal">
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
                endIcon={<NorthEastRoundedIcon />}
                onClick={() => onNavigate('proyectos')}
              >
                View projects
              </Button>
              <Button className="button-text" onClick={() => onNavigate('contacto')}>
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
      )}
      <div className="hero-bottom"><span>01 / 06</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
  );
}
