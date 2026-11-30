import ExperienceTimelineItem from './ExperienceTimelineItem.jsx';

export default function ExperienceTimeline({
  items = [],
  defaultExpanded = true,
  expandedItems,
  onExpandedChange,
  className = '',
  itemClassName = '',
}) {
  return (
    <div className={`experience-timeline ${className}`.trim()}>
      {items.map((item, index) => (
        <ExperienceTimelineItem
          key={item.id ?? item.role ?? index}
          item={item}
          index={index}
          defaultExpanded={defaultExpanded}
          expanded={expandedItems?.[item.id ?? item.role]}
          onExpandedChange={onExpandedChange}
          className={itemClassName}
        />
      ))}
    </div>
  );
}
