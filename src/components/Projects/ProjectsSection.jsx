import { useState } from 'react';
import { Container, Tab, Tabs } from '@mui/material';
import ProjectCard from './ProjectCard.jsx';
import { defaultProjects, projectFilters } from './projectsData.jsx';
import useSectionMount from '../../hooks/useSectionMount.js';
import useStaggeredCount from '../../hooks/useStaggeredCount.js';
import './projects.css';

export default function ProjectsSection({
  id = 'proyectos',
  sectionIndex = '04 — FEATURED GITHUB PROJECTS',
  title = 'Built to explore',
  highlight = 'new ideas.',
  projects = defaultProjects,
  filters = projectFilters,
  footnote = 'ACADEMIC AND TEAM PROJECTS · OPEN ON GITHUB',
  containerMaxWidth = 'lg',
}) {
  const [projectFilter, setProjectFilter] = useState('All');
  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((project) => project.type === projectFilter);
  const {
    isMounted,
    reservedHeight,
    sectionRef,
    sectionStyle,
  } = useSectionMount({
    desktopHeight: 950,
    mobileHeight: 1700,
  });
  const visibleProjectCount = useStaggeredCount(visibleProjects.length, isMounted, 85, projectFilter);
  const sectionMountStyle = isMounted && visibleProjectCount < visibleProjects.length
    ? { minHeight: `${reservedHeight}px` }
    : sectionStyle;

  return (
    <section
      className="projects-section section-pad"
      id={id}
      ref={sectionRef}
      style={sectionMountStyle}
    >
      {isMounted && <Container maxWidth={containerMaxWidth} className="section-reveal">
        <div className="projects-heading">
          <div className="section-heading">
            <span className="section-index">{sectionIndex}</span>
            <h2>{title} <em>{highlight}</em></h2>
          </div>
          <Tabs
            className="project-filters"
            value={projectFilter}
            onChange={(_, value) => setProjectFilter(value)}
            aria-label="Filter projects"
            selectionFollowsFocus
          >
            {filters.map((filter) => (
              <Tab key={filter} label={filter} value={filter} />
            ))}
          </Tabs>
        </div>
        <div className="project-grid section-reveal-list">
          {visibleProjects.slice(0, visibleProjectCount).map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
        {footnote && <div className="projects-footnote">{footnote} <span>↗</span></div>}
      </Container>}
    </section>
  );
}
