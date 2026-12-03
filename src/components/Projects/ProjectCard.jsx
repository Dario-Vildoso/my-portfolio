import { Card, CardContent, IconButton } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

export default function ProjectCard({ project, index }) {
  const hasImage = typeof project.image === 'string' && project.image.trim().length > 0;
  const projectLink = (
    <IconButton
      component="a"
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.name} on GitHub`}
      title={`Open ${project.name} on GitHub`}
      className={hasImage ? 'project-open' : 'project-open project-open--inline'}
    >
      <ArrowOutwardRoundedIcon />
    </IconButton>
  );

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

  const titleUrl =
  project.liveUrl?.trim() ||
  project.demoUrl?.trim()

  return (
    <Card
      className={`project-card project-card--${project.color}`}
      elevation={0}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {hasImage && (
        <div className={`project-image ${project.color}`}>
          <img src={project.image} alt={`Illustration for ${project.name}`} />
          <span className="project-count">0{index + 1}</span>
          {projectLink}
        </div>
      )}
      <CardContent className="project-content">
        <div className={`project-title-row${hasImage ? '' : ' project-title-row--no-image'}`}>
          <div className="project-title-main">
            <h3>
              {titleUrl ? (
                <a
                  className="project-title-link"
                  href={titleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.name}
                </a>
              ) : (
                project.name
              )}
            </h3>

            {project.liveUrl?.trim() && (
              <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live
              </a>
            )}

            {project.demoUrl?.trim() && (
              <a className="project-demo-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                Demo
              </a>
            )}
          </div>
          <div className="project-source">
            <span>{project.source}</span>
            {!hasImage && projectLink}
          </div>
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
