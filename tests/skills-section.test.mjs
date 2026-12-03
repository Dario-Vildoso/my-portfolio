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

const [{ default: SkillsSection }, { defaultLanguages }] = await Promise.all([
  vite.ssrLoadModule('/src/components/Skills/SkillsSection.jsx'),
  vite.ssrLoadModule('/src/components/Skills/skillsData.jsx'),
]);

test('renders the language filter and configured audio recordings', () => {
  const markup = renderToStaticMarkup(React.createElement(SkillsSection));

  assert.match(markup, /02 — SKILLS &amp; TECHNOLOGIES/);
  assert.match(markup, /Technologies I use/);
  assert.match(markup, /Language skills/);
  assert.match(markup, /Native Spanish · English \(C1\)/);
  assert.ok(markup.includes(`source src="${defaultLanguages[0].audioSrc}"`));
  assert.ok(defaultLanguages.every((language) => Boolean(language.audioSrc)));
  assert.match(markup, /Select language sample/);
  assert.match(markup, /role="tab"/);
  assert.doesNotMatch(markup, /language-card/);
  assert.ok(markup.indexOf('skills-language-section') > markup.indexOf('skills-network'));
});

test('selectable languages use their own configured audio source', () => {
  const markup = renderToStaticMarkup(
    React.createElement(SkillsSection, {
      languages: [
        { id: 'spanish', label: 'Spanish', lang: 'es-ES', level: 'Native', audioSrc: '/audio/spanish.mp3' },
        { id: 'english', label: 'English', lang: 'en-US', level: 'C1', audioSrc: '/audio/english.mp3' },
      ],
    }),
  );

  assert.match(markup, /Spanish/);
  assert.match(markup, /English/);
  assert.match(markup, /source src="\/audio\/spanish\.mp3"/);
  assert.doesNotMatch(markup, /source src="\/audio\/english\.mp3"/);
});

test('playback stays disabled for a language without a configured audio source', () => {
  const markup = renderToStaticMarkup(
    React.createElement(SkillsSection, {
      languages: [{ id: 'spanish', label: 'Spanish', lang: 'es-ES', level: 'Native' }],
    }),
  );

  assert.match(markup, /Audio sample for Spanish is not configured/);
  assert.match(markup, /Add a recording to enable playback/);
  assert.match(markup, /language-player-play[^>]*disabled/);
  assert.doesNotMatch(markup, /Voice preview|Speaking|VOICE|PREVIEW/);
  assert.doesNotMatch(markup, /source src=/);
});
