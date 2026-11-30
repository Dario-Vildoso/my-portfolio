import { useId, useRef, useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, IconButton } from '@mui/material';
import DragIndicatorRoundedIcon from '@mui/icons-material/DragIndicatorRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import SkillChip from './SkillChip.jsx';

export default function SkillGroupCard({
  title,
  icon,
  skills = [],
  position = 'top-left',
  titleClassName = '',
  listClassName = '',
  className = '',
  defaultExpanded = true,
  expanded,
  onChange,
  draggable = true,
  initialPosition = { x: 0, y: 0 },
  onPositionChange,
  expandIcon = <ExpandMoreRoundedIcon />,
  style = {},
  ...accordionProps
}) {
  const generatedId = useId();
  const dragRef = useRef(null);
  const [dragPosition, setDragPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);
  const panelId = `skill-panel-${generatedId}`;
  const isExpanded = expanded === undefined ? uncontrolledExpanded : expanded;

  const startDrag = (event) => {
    if (!draggable || event.button !== 0) return;

    const card = event.currentTarget.closest('.skill-group-card-wrapper');
    const boundsElement = card?.closest('.skills-network');
    if (!card || !boundsElement) return;

    event.preventDefault();
    event.stopPropagation();
    const cardRect = card.getBoundingClientRect();
    const boundsRect = boundsElement.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      position: dragPosition,
      bounds: {
        minX: boundsRect.left - cardRect.left,
        maxX: boundsRect.right - cardRect.right,
        minY: boundsRect.top - cardRect.top,
        maxY: boundsRect.bottom - cardRect.bottom,
      },
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = Math.min(Math.max(event.clientX - drag.x, drag.bounds.minX), drag.bounds.maxX);
    const deltaY = Math.min(Math.max(event.clientY - drag.y, drag.bounds.minY), drag.bounds.maxY);
    const nextPosition = {
      x: drag.position.x + deltaX,
      y: drag.position.y + deltaY,
    };
    setDragPosition(nextPosition);
    onPositionChange?.(nextPosition);
  };

  const stopDrag = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleAccordionChange = (event, nextExpanded) => {
    if (expanded === undefined) setUncontrolledExpanded(nextExpanded);
    onChange?.(event, nextExpanded);
  };

  return (
    <div
      className={`skill-group-card-wrapper skill-group-card-wrapper--${position} ${isDragging ? 'is-dragging' : ''} ${className}`.trim()}
      style={{
        ...style,
        '--skill-drag-x': `${dragPosition.x}px`,
        '--skill-drag-y': `${dragPosition.y}px`,
      }}
    >
      <Accordion
        {...accordionProps}
        className="skill-group-card"
        expanded={isExpanded}
        onChange={handleAccordionChange}
      >
        <AccordionSummary
          className="skill-group-summary"
          expandIcon={expandIcon}
          id={`${panelId}-header`}
          aria-controls={`${panelId}-content`}
        >
          <div className="skill-group-title">
            {icon}
            <h3 className={titleClassName}>{title}</h3>
          </div>
        </AccordionSummary>
        <AccordionDetails className="skill-group-details" id={`${panelId}-content`}>
          <div className={`skill-list ${listClassName}`.trim()}>
            {skills.map((skill, index) => {
              const chipProps = typeof skill === 'string' ? { label: skill } : skill;
              return (
                <SkillChip
                  key={chipProps.id ?? chipProps.label ?? index}
                  {...chipProps}
                />
              );
            })}
          </div>
        </AccordionDetails>
      </Accordion>
      {draggable && (
        <IconButton
          className="skill-group-drag-handle"
          aria-label={`Move ${title} card`}
          title="Drag to move"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onLostPointerCapture={stopDrag}
          onClick={(event) => event.stopPropagation()}
        >
          <DragIndicatorRoundedIcon />
        </IconButton>
      )}
    </div>
  );
}
