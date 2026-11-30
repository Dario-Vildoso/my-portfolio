const defaultStars = [
  { x: '13%', y: '22%', size: '8px', delay: '0s' },
  { x: '78%', y: '14%', size: '6px', delay: '.8s' },
  { x: '91%', y: '38%', size: '9px', delay: '1.6s' },
  { x: '84%', y: '79%', size: '7px', delay: '.4s' },
  { x: '25%', y: '88%', size: '6px', delay: '1.2s' },
  { x: '5%', y: '60%', size: '9px', delay: '2s' },
  { x: '38%', y: '7%', size: '5px', delay: '1.8s' },
  { x: '62%', y: '94%', size: '8px', delay: '.6s' },
  { x: '42%', y: '96%', size: '4px', delay: '2.4s' },
  { x: '96%', y: '62%', size: '5px', delay: '1s' },
];

export default function EducationStars({
  stars = defaultStars,
  className = '',
}) {
  if (!stars.length) return null;

  return (
    <div className={`education-stars ${className}`.trim()} aria-hidden="true">
      {stars.map((star, index) => (
        <span
          className={`education-star ${star.shape === 'dot' ? 'education-star--dot' : ''} ${star.className ?? ''}`.trim()}
          key={star.id ?? `${star.x}-${star.y}-${index}`}
          style={{
            '--star-x': star.x,
            '--star-y': star.y,
            '--star-size': star.size ?? '7px',
            '--star-delay': star.delay ?? `${index * 0.3}s`,
            '--star-duration': star.duration ?? '2.8s',
            '--star-color': star.color ?? '#fff2a1',
          }}
        />
      ))}
    </div>
  );
}
