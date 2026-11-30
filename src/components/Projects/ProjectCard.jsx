import { Card, CardContent, IconButton } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

export default function ProjectCard({ project, index }) {
  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`);
    event.currentTarget.style.setProperty('--reflection-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--reflection-y', `${y * 100}%`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <Card
      className={`project-card project-card--${project.color}`}
      elevation={0}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className={`project-image ${project.color}`}>
        <img src={project.image} alt={`Illustration for ${project.name}`} />
        <span className="project-count">0{index + 1}</span>
        <IconButton aria-label={`View contribution ${project.name}`} className="project-open">
          <ArrowOutwardRoundedIcon />
        </IconButton>
      </div>
      <CardContent className="project-content">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span>{project.year}</span>
        </div>
        <p>{project.description}</p>
        <span className="project-type">{project.type}</span>
        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
