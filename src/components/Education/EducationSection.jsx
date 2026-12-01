import { Container } from '@mui/material';
import EducationItemCard from './EducationItemCard.jsx';
import EducationOrb from './EducationOrb.jsx';
import { defaultEducation } from './educationData.jsx';
import useSectionMount from '../../hooks/useSectionMount.js';
import useStaggeredCount from '../../hooks/useStaggeredCount.js';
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
  const {
    isMounted,
    reservedHeight,
    sectionRef,
    sectionStyle,
  } = useSectionMount({
    desktopHeight: 900,
    mobileHeight: 1200,
  });
  const visibleItemCount = useStaggeredCount(items.length, isMounted, 100);
  const sectionMountStyle = isMounted && visibleItemCount < items.length
    ? { minHeight: `${reservedHeight}px` }
    : sectionStyle;

  return (
    <section
      className={`education-section section-pad ${className}`.trim()}
      id={id}
      ref={sectionRef}
      style={sectionMountStyle}
    >
      {isMounted && <Container maxWidth={containerMaxWidth} className={`section-reveal ${containerClassName}`.trim()}>
        <div className="education-layout section-reveal">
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
          <div className={`education-content section-reveal ${rightColumnClassName}`.trim()}>
            <div className="education-heading section-heading">
              <span className="section-index">{sectionIndex}</span>
              <h2>{title}<br /><em>{highlight}</em></h2>
            </div>
            <div className="education-items section-reveal-list">
              {items.slice(0, visibleItemCount).map((item, index) => (
                <EducationItemCard
                  key={item.id ?? item.title ?? index}
                  item={item}
                  className={itemClassName}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>}
    </section>
  );
}
