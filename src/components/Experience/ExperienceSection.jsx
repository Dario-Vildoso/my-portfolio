import { Container } from '@mui/material';
import { defaultExperience } from './experienceData.jsx';
import ExperienceTimeline from './ExperienceTimeline.jsx';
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
  return (
    <section className={`experience-section section-pad ${className}`.trim()} id={id}>
      <Container maxWidth={containerMaxWidth} className={containerClassName}>
        <div className={`experience-section-heading section-heading ${headingClassName}`.trim()}>
          <span className="section-index">{sectionIndex}</span>
          <h2>{title}<br /><em>{highlight}</em></h2>
          {intro && <p className="experience-intro">{intro}</p>}
        </div>
        <ExperienceTimeline
          items={items}
          defaultExpanded={defaultExpanded}
          expandedItems={expandedItems}
          onExpandedChange={onExpandedChange}
          className={timelineClassName}
        />
      </Container>
    </section>
  );
}
