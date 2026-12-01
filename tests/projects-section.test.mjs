import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  root: process.cwd(),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});

after(() => vite.close());

const [{ default: ProjectsSection }, { default: ProjectCard }, projectData] = await Promise.all([
  vite.ssrLoadModule('/src/components/Projects/ProjectsSection.jsx'),
  vite.ssrLoadModule('/src/components/Projects/ProjectCard.jsx'),
  vite.ssrLoadModule('/src/components/Projects/projectsData.jsx'),
]);

test('renders the featured GitHub projects with matching category filters and links', () => {
  const markup = renderToStaticMarkup(React.createElement(ProjectsSection));
  const { defaultProjects, projectFilters } = projectData;

  assert.equal(defaultProjects.length, 6);
  assert.deepEqual(projectFilters, ['All', 'AI', 'Full Stack', 'Backend']);
  assert.deepEqual(
    [...new Set(defaultProjects.map((project) => project.type))].sort(),
    ['AI', 'Backend', 'Full Stack'],
  );
  assert.match(markup, /Filter projects/);
  assert.match(markup, /FEATURED GITHUB PROJECTS/);
  assert.equal((markup.match(/aria-label="Open [^"]+ on GitHub"/g) ?? []).length, 6);
  assert.doesNotMatch(markup, /class="project-image/);
  assert.ok(defaultProjects.every((project) => project.url.startsWith('https://github.com/')));
});

test('omits the image area for missing or blank images while keeping the project link', () => {
  for (const image of [undefined, '', '  ']) {
    const markup = renderToStaticMarkup(
      React.createElement(ProjectCard, {
        project: { ...projectData.defaultProjects[0], image },
        index: 0,
      }),
    );

    assert.doesNotMatch(markup, /class="project-image/);
    assert.match(markup, /aria-label="Open Unsupervised Learning on GitHub"/);
  }
});
