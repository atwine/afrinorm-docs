import { expect, test, type Page } from '@playwright/test';

// Every page the sitemap lists, as a path (the sitemap holds absolute URLs
// for whatever `site` the build used).
async function allPaths(page: Page): Promise<string[]> {
  const index = await (await page.request.get('/sitemap-index.xml')).text();
  const sitemaps = [...index.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const paths: string[] = [];
  for (const sitemap of sitemaps) {
    const xml = await (await page.request.get(sitemap)).text();
    paths.push(...[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
  }
  return paths;
}

test('the home page shows the before-and-after example and the three reader paths', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Put the marks back');
  await expect(page.getByText('Sugbon o daadaa').first()).toBeVisible();
  for (const path of ['New to this', 'Building on it', 'Researcher']) {
    await expect(page.getByRole('link', { name: new RegExp(path) })).toBeVisible();
  }
});

test('every page loads, has a title, a description and no browser errors', async ({ page }) => {
  const paths = await allPaths(page);
  expect(paths.length).toBeGreaterThan(20);
  for (const path of paths) {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator('h1').first(), path).toBeVisible();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length ?? 0, `${path} needs a description for search engines`).toBeGreaterThan(40);
    expect(errors, path).toEqual([]);
    page.removeAllListeners('pageerror');
  }
});

test('no internal link is broken', async ({ page }) => {
  const paths = await allPaths(page);
  const links = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const hrefs = await page.locator('a[href]').evaluateAll((as) =>
      as.map((a) => (a as HTMLAnchorElement).href),
    );
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin === new URL(page.url()).origin) links.add(url.pathname);
    }
  }
  for (const link of links) {
    const response = await page.request.get(link);
    expect(response.status(), `broken link: ${link}`).toBe(200);
  }
});

test('search finds a page by a word on it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /search/i }).first().click();
  const box = page.getByRole('dialog', { name: 'Search' }).getByRole('textbox');
  await box.fill('skeleton projection');
  const firstResult = page.locator('.pagefind-ui__result-link').first();
  await expect(firstResult).toBeVisible({ timeout: 10_000 });
  await firstResult.click();
  await expect(page.locator('main')).toContainText(/skeleton/i);
});

test('search engines can read the site: sitemap and software description', async ({ page }) => {
  expect((await page.request.get('/sitemap-index.xml')).status()).toBe(200);
  await page.goto('/');
  const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(jsonLd ?? '{}');
  expect(data['@type']).toBe('SoftwareSourceCode');
  expect(data.codeRepository).toBe('https://github.com/atwine/afrinorm');
});
