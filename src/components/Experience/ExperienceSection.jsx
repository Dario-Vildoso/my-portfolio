import { Container } from '@mui/material';
import { defaultExperience } from './experienceData.jsx';
import ExperienceTimeline from './ExperienceTimeline.jsx';
import useSectionMount from '../../hooks/useSectionMount.js';
import useStaggeredCount from '../../hooks/useStaggeredCount.js';
import './experience.css';

export default function ExperienceSection({
  id = 'experiencia',
  sectionIndex = '03 — EXPERIENCE',
  title = 'Engineering in',
  highlight = 'action.',
  intro = 'Professional experience in full-stack development, application modernization, and operational efficiency.',
  items = defaultExperience,
  defaultExpanded = true,
  expandedItems,
  onExpandedChange,
  containerMaxWidth = 'lg',
  className = '',
  containerClassName = '',
  headingClassName = '',
  timelineClassName = '',
}) {
  const {
    isMounted,
    reservedHeight,
    sectionRef,
    sectionStyle,
  } = useSectionMount({
    desktopHeight: 900,
    mobileHeight: 1300,
  });
  const visibleItemCount = useStaggeredCount(items.length, isMounted, 100);
  const sectionMountStyle = isMounted && visibleItemCount < items.length
    ? { minHeight: `${reservedHeight}px` }
    : sectionStyle;

  return (
    <section
      className={`experience-section section-pad ${className}`.trim()}
      id={id}
      ref={sectionRef}
      style={sectionMountStyle}
    >
      {isMounted && <Container maxWidth={containerMaxWidth} className={`section-reveal ${containerClassName}`.trim()}>
        <div className={`experience-section-heading section-heading ${headingClassName}`.trim()}>
          <span className="section-index">{sectionIndex}</span>
          <h2>{title}<br /><em>{highlight}</em></h2>
          {intro && <p className="experience-intro">{intro}</p>}
        </div>
        <ExperienceTimeline
          items={items.slice(0, visibleItemCount)}
          defaultExpanded={defaultExpanded}
          expandedItems={expandedItems}
          onExpandedChange={onExpandedChange}
          className={`section-reveal-list ${timelineClassName}`.trim()}
        />
      </Container>}
    </section>
  );
}
