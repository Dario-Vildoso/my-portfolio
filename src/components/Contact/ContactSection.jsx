import { Button, Container } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import useSectionMount from '../../hooks/useSectionMount.js';
import './contact.css';

export default function ContactSection({ onNavigate }) {
  const { isMounted, sectionRef, sectionStyle } = useSectionMount({
    desktopHeight: 500,
    mobileHeight: 700,
  });

  return (
    <section className="contact-section" id="contacto" ref={sectionRef} style={sectionStyle}>
      {isMounted && (
        <Container maxWidth="lg" className="section-reveal">
          <span className="section-index">06 — CONTACT</span>
          <div className="contact-layout section-reveal">
            <h2>Let’s talk about<br />your next <em>project.</em></h2>
            <div className="contact-copy section-reveal">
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
            <a href="#inicio" onClick={(event) => { event.preventDefault(); onNavigate('inicio'); }}>BACK TO TOP ↑</a>
          </div>
        </Container>
      )}
    </section>
  );
}
