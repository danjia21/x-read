import {readFile} from 'node:fs/promises';
import {test, expect} from './fixtures.js';

const journal = 'https://read.danjia.me';
const publisher = 'https://publisher.example/article';
const original = publisher + '#section';

test('Safari userscript opens the original and places notes without a status line', async ({page, context, reader}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-safari', 'Safari userscript workflow');
  reader.github.articleMarkdown = `---
format: notes-v1
title: Browser rendering
source_url: ${original}
---
# Reading guide

An annotation for the publisher page.
`;
  const handoffs = new Map();
  await context.exposeBinding('userscriptsAPI', async ({page}, method, ...args) => {
    switch (method) {
      case 'listValues': return [...handoffs.keys()];
      case 'setValue': handoffs.set(...args); break;
      case 'getValue': return handoffs.get(args[0]);
      case 'deleteValue': handoffs.delete(args[0]); break;
      case 'openInTab': {
        const article = await page.context().newPage();
        await article.goto(args[0]);
        break;
      }
    }
  });
  const script = await readFile(new URL('../dist/x-read.user.js', import.meta.url), 'utf8');
  await context.addInitScript(() => {
    window.GM = Object.fromEntries(['listValues', 'setValue', 'getValue', 'deleteValue', 'openInTab']
      .map(method => [method, (...args) => window.userscriptsAPI(method, ...args)]));
  });
  await context.addInitScript(`document.addEventListener('DOMContentLoaded', () => {
    ${script}
  }, {once: true});`);

  await context.route('**/*', async route => {
    const {origin, pathname, search, href} = new URL(route.request().url());
    if (origin === journal) {
      return route.fulfill({response: await route.fetch({url: reader.origin + pathname + search})});
    }
    if (href === publisher) {
      return route.fulfill({contentType: 'text/html', body: '<!doctype html><article><h1 id="section">Publisher fixture</h1><p>Publisher article fixture.</p></article>'});
    }
    await route.abort();
  });

  await page.goto(journal);
  const setup = await page.getByRole('link', {name: 'Set up x-read Notes for iPhone and iPad'}).getAttribute('href');
  const setupPage = await context.newPage();
  await setupPage.goto(new URL(setup, journal).href);
  await expect(setupPage.getByRole('link', {name: 'download x-read.user.js'})).toHaveAttribute('download', '');
  const download = await setupPage.request.get(reader.origin + '/x-read.user.js');
  expect(download.ok()).toBeTruthy();
  expect(await download.text()).toBe(script);
  await setupPage.close();

  const direct = await context.newPage();
  await direct.goto(original);
  await expect(direct.locator('article > div')).toHaveCount(0);
  await direct.close();

  const entry = page.locator('.entry').filter({has: page.getByRole('heading', {name: 'Browser rendering'})});
  const button = entry.getByRole('button', {name: 'Read with notes'});
  const [article] = await Promise.all([context.waitForEvent('page'), button.click()]);
  await expect(article).toHaveURL(original);
  await expect(article.locator('article > div')).toBeVisible();
  await expect.poll(() => handoffs.size).toBe(0);
  await expect(button).toBeEnabled();
  await expect(entry.locator('.entry-action-status')).toBeHidden();
});
