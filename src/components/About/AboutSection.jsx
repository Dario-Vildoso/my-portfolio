import useSectionMount from '../../hooks/useSectionMount.js';
import './about.css';

export default function AboutSection() {
  const {
    isMounted,
    reservedHeight,
    sectionRef,
    sectionStyle,
  } = useSectionMount({ desktopHeight: 600, mobileHeight: 850 });

  return (
    <section className="hero-gradient" id="perfil" ref={sectionRef} style={sectionStyle}>
      <section
        className="about-section section-reveal"
        maxWidth="lg"
        style={isMounted ? undefined : { height: `${Math.max(0, reservedHeight - 80)}px` }}
      >
        {isMounted && (
          <>
            <div className="section-heading">
              <span className="section-index">01 — ABOUT ME</span>
              <h2>Understand the problem.<br /><em>Design the solution.</em></h2>
            </div>
            <div className="about-grid section-reveal">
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
                <div className="about-stats section-reveal-list">
                  <div><strong>1+</strong><span>YEAR OF PROFESSIONAL EXPERIENCE</span></div>
                  <div><strong>2</strong><span>SOFTWARE DEVELOPMENT ROLES</span></div>
                  <div><strong>C1</strong><span>ENGLISH PROFICIENCY</span></div>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </section>
  );
}
