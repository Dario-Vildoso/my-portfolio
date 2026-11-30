import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  root: process.cwd(),
  server: { middlewareMode: true },
  appType: 'custom',
});

after(() => vite.close());

const { default: SkillsSection } = await vite.ssrLoadModule(
  '/src/components/Skills/SkillsSection.jsx',
);

test('renders the section heading and configurable language audio source', () => {
  const markup = renderToStaticMarkup(
    React.createElement(SkillsSection, {
      languageAudioSrc: '/audio/language-sample.mp3',
    }),
  );

  assert.match(markup, /02 — SKILLS &amp; TECHNOLOGIES/);
  assert.match(markup, /Technologies I use/);
  assert.match(markup, /Language skills/);
  assert.match(markup, /Native Spanish · English \(C1\)/);
  assert.match(markup, /source src="\/audio\/language-sample\.mp3"/);
  assert.ok(markup.indexOf('skills-language-section') > markup.indexOf('skills-network'));
});
