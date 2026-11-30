import { useId, useState } from 'react';
import { Collapse, IconButton } from '@mui/material';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';

export default function ExperienceTimelineItem({
  item,
  index,
  defaultExpanded = true,
  expanded,
  onExpandedChange,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(defaultExpanded);
  const generatedId = useId();
  const detailsId = `experience-details-${generatedId}`;
  const isExpanded = expanded === undefined ? isOpen : expanded;
  const side = index % 2 === 0 ? 'left' : 'right';

  const toggleDetails = () => {
    const nextExpanded = !isExpanded;
    if (expanded === undefined) setIsOpen(nextExpanded);
    onExpandedChange?.(nextExpanded, item);
  };

  return (
    <article className={`experience-timeline-item experience-timeline-item--${side} ${className}`.trim()}>
      <div className="experience-timeline-slot experience-timeline-slot--left">
        {side === 'left' && <ExperienceCard item={item} detailsId={detailsId} isExpanded={isExpanded} onToggle={toggleDetails} />}
      </div>
      <div className="experience-timeline-axis">
        <IconButton
          className={`experience-timeline-node ${isExpanded ? 'is-expanded' : ''}`}
          aria-label={`${isExpanded ? 'Hide' : 'Show'} details: ${item.role}`}
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={toggleDetails}
        >
          {item.icon ?? <ExpandMoreRoundedIcon />}
        </IconButton>
      </div>
      <div className="experience-timeline-slot experience-timeline-slot--right">
        {side === 'right' && <ExperienceCard item={item} detailsId={detailsId} isExpanded={isExpanded} onToggle={toggleDetails} />}
      </div>
    </article>
  );
}

function ExperienceCard({ item, detailsId, isExpanded, onToggle }) {
  const updateReflectionPosition = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--reflection-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--reflection-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <div
      className={`experience-card ${isExpanded ? 'is-expanded' : ''}`}
      onPointerMove={updateReflectionPosition}
    >
      <button
        className="experience-card-heading"
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={onToggle}
      >
        <span className="experience-card-period">{item.period}</span>
        <span className="experience-card-heading-row">
          <span>
            <span className="experience-card-role">{item.role}</span>
            <span className="experience-card-company">{item.company}</span>
          </span>
          <ExpandMoreRoundedIcon className="experience-card-chevron" />
        </span>
      </button>
      <Collapse in={isExpanded} timeout={250}>
        <div className="experience-card-details" id={detailsId}>
          <p>{item.description}</p>
          {item.technologies?.length > 0 && (
            <div className="experience-card-technologies">
              {item.technologies.map((technology, index) => (
                <span key={`${technology}-${index}`}>{technology}</span>
              ))}
            </div>
          )}
        </div>
      </Collapse>
    </div>
  );
}
