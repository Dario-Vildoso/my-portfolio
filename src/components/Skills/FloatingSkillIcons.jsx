const defaultTrajectories = [
  { x: '-358px', y: '-232px', size: '43px', delay: '0s', duration: '4.4s', rotation: '-24deg', opacity: '0.5' },
  { x: '-182px', y: '-485px', size: '37px', delay: '.8s', duration: '5.2s', rotation: '18deg', opacity: '0.6' },
  { x: '228px', y: '-64px', size: '50px', delay: '1.7s', duration: '4.8s', rotation: '-12deg', opacity: '0.7' },
  { x: '452px', y: '-222px', size: '66px', delay: '.4s', duration: '5.5s', rotation: '28deg', opacity: '0.9'},
  { x: '184px', y: '-328px', size: '46px', delay: '2.1s', duration: '4.6s', rotation: '-20deg', opacity: '0' },
  { x: '345px', y: '312px', size: '41px', delay: '1.1s', duration: '5.1s', rotation: '16deg', opacity: '0.8'},
  { x: '150px', y: '274px', size: '38px', delay: '2.6s', duration: '4.9s', rotation: '-26deg', opacity: '0.7' },
  { x: '-183px', y: '368px', size: '65px', delay: '.3s', duration: '5.4s', rotation: '21deg', opacity: '0.6'},
  { x: '-76px', y: '378px', size: '46px', delay: '1.9s', duration: '4.7s', rotation: '-14deg', opacity: '0.5' },
  { x: '-85px', y: '-428px', size: '30px', delay: '2.9s', duration: '5.2s', rotation: '25deg', opacity: '0.8' },
  { x: '-18px', y: '292px', size: '54px', delay: '1.4s', duration: '4.5s', rotation: '-18deg', opacity: '0.6' },
  { x: '192px', y: '142px', size: '45px', delay: '3.2s', duration: '5.6s', rotation: '12deg', opacity: '0.9' },
];

export default function FloatingSkillIcons({
  icons = [],
  count = defaultTrajectories.length,
  trajectories = defaultTrajectories,
  className = '',
}) {
  if (icons.length === 0 || trajectories.length === 0 || count <= 0) return null;

  return (
    <div className={`skills-floating-icons ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => {
        const trajectory = trajectories[index % trajectories.length];
        const style = {
          '--particle-x': trajectory.x,
          '--particle-y': trajectory.y,
          '--particle-size': trajectory.size,
          '--particle-delay': trajectory.delay,
          '--particle-duration': trajectory.duration,
          '--particle-rotation': trajectory.rotation,
          '--particle-color': trajectory.color,
          '--particle-opacity': trajectory.opacity,
        };

        return (
          <span className="skills-floating-icon" key={`${index}-${trajectory.x}-${trajectory.y}`} style={style}>
            {icons[index % icons.length]}
          </span>
        );
      })}
    </div>
  );
}
