import { Container } from '@mui/material';
import EducationItemCard from './EducationItemCard.jsx';
import EducationOrb from './EducationOrb.jsx';
import { defaultEducation } from './educationData.jsx';
import './education.css';

export default function EducationSection({
  id = 'formacion',
  sectionIndex = '05 — EDUCATION',
  title = 'Strong foundations',
  highlight = 'for thoughtful software.',
  items = defaultEducation,
  orbitIcons,
  brainIcon,
  orbLabel,
  stars,
  starsClassName = '',
  containerMaxWidth = 'lg',
  className = '',
  containerClassName = '',
  leftColumnClassName = '',
  rightColumnClassName = '',
  orbClassName = '',
  itemClassName = '',
}) {
  return (
    <section className={`education-section section-pad ${className}`.trim()} id={id}>
      <Container maxWidth={containerMaxWidth} className={containerClassName}>
        <div className="education-layout">
          <div className={`education-visual ${leftColumnClassName}`.trim()}>
            <EducationOrb
              orbitIcons={orbitIcons}
              brainIcon={brainIcon}
              label={orbLabel}
              stars={stars}
              starsClassName={starsClassName}
              className={orbClassName}
            />
          </div>
          <div className={`education-content ${rightColumnClassName}`.trim()}>
            <div className="education-heading section-heading">
              <span className="section-index">{sectionIndex}</span>
              <h2>{title}<br /><em>{highlight}</em></h2>
            </div>
            <div className="education-items">
              {items.map((item, index) => (
                <EducationItemCard
                  key={item.id ?? item.title ?? index}
                  item={item}
                  className={itemClassName}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
