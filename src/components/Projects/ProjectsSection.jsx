import { useState } from 'react';
import { Container, Tab, Tabs } from '@mui/material';
import ProjectCard from './ProjectCard.jsx';
import { defaultProjects, projectFilters } from './projectsData.jsx';
import './projects.css';

export default function ProjectsSection({
  id = 'proyectos',
  sectionIndex = '04 — SELECTED CONTRIBUTIONS',
  title = 'Improving how work gets',
  highlight = 'done.',
  projects = defaultProjects,
  filters = projectFilters,
  footnote = 'WORK HIGHLIGHTS · BASED ON PROFESSIONAL EXPERIENCE',
  containerMaxWidth = 'lg',
}) {
  const [projectFilter, setProjectFilter] = useState('All');
  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((project) => project.type === projectFilter);

  return (
    <section className="projects-section section-pad" id={id}>
      <Container maxWidth={containerMaxWidth}>
        <div className="projects-heading">
          <div className="section-heading">
            <span className="section-index">{sectionIndex}</span>
            <h2>{title} <em>{highlight}</em></h2>
          </div>
          <Tabs
            className="project-filters"
            value={projectFilter}
            onChange={(_, value) => setProjectFilter(value)}
            aria-label="Filter contributions"
            selectionFollowsFocus
          >
            {filters.map((filter) => (
              <Tab key={filter} label={filter} value={filter} />
            ))}
          </Tabs>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
        {footnote && <div className="projects-footnote">{footnote} <span>↗</span></div>}
      </Container>
    </section>
  );
}
