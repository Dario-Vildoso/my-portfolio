import FloatingSkillIcons from './FloatingSkillIcons.jsx';

export default function SkillsCore({
  image,
  imageAlt = '',
  imageClassName = '',
  frameClassName = '',
  className = '',
  floatingIcons = [],
  floatingIconCount = 12,
  floatingIconTrajectories,
  floatingIconsClassName = '',
}) {
  return (
    <div className={`skills-core ${className}`.trim()}>
      <FloatingSkillIcons
        icons={floatingIcons}
        count={floatingIconCount}
        trajectories={floatingIconTrajectories}
        className={floatingIconsClassName}
      />
      <div className={`skills-emblem ${frameClassName}`.trim()}>
        <img className={imageClassName} src={image} alt={imageAlt} />
      </div>
    </div>
  );
}
