import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function applySeoToHtml(template, { path: routePath, ssrAttr, title, description, canonicalUrl, ogImage, robots, jsonLd, appHtml }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(title)}</title>`);
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtmlAttr(robots)}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`
  );

  if (jsonLd) {
    html = html.replace(
      /<script id="smartgodown-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="smartgodown-jsonld" type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`
    );
  } else {
    html = html.replace(/<script id="smartgodown-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  }

  html = html.replace('data-ssr-route="__TEMPLATE__"', `data-ssr-route="${escapeHtmlAttr(ssrAttr)}"`);
  html = html.replace('<!--ssr-outlet-->', appHtml);

  if (html.includes('?v=6') || html.includes('?v=7') || html.includes('www.smartgodown.in')) {
    throw new Error(`Forbidden legacy URL (?v=6/?v=7/www) found in rendered ${routePath}`);
  }
  return html;
}

async function main() {
  const template = fs.readFileSync(templatePath, 'utf8');
  const serverEntry = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
  const { ROUTE_SEO_LIST, buildJsonLdGraph, getCanonicalUrl, renderRoute } = serverEntry;

  const seenTitles = new Set();

  for (const seo of ROUTE_SEO_LIST) {
    if (seenTitles.has(seo.title)) {
      throw new Error(`Duplicate SEO title detected for ${seo.path}: ${seo.title}`);
    }
    seenTitles.add(seo.title);

    const appHtml = await renderRoute(seo.path);
    if (!appHtml || appHtml.trim().length < 200) {
      throw new Error(`SSG render output unexpectedly short for ${seo.path}`);
    }

    const html = applySeoToHtml(template, {
      path: seo.path,
      ssrAttr: seo.path,
      title: seo.title,
      description: seo.description,
      canonicalUrl: getCanonicalUrl(seo.path),
      ogImage: `https://smartgodown.in${seo.screenshot ?? '/screenshots/pos-coil-mtr-upi.png'}`,
      robots: 'index, follow, max-image-preview:large',
      jsonLd: buildJsonLdGraph(seo.path),
      appHtml,
    });

    if (seo.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
      console.log('[SSG] Pre-rendered / -> dist\\index.html');
    } else {
      const slug = seo.path.replace(/^\/+/, '');
      // Write BOTH <slug>.html (cleanUrls / extensionless) and <slug>/index.html (trailing-slash compatibility)
      const cleanFile = path.join(distDir, `${slug}.html`);
      const dirFile = path.join(distDir, slug, 'index.html');
      fs.writeFileSync(cleanFile, html, 'utf8');
      fs.mkdirSync(path.dirname(dirFile), { recursive: true });
      fs.writeFileSync(dirFile, html, 'utf8');
      console.log(`[SSG] Pre-rendered ${seo.path} -> dist\\${slug}.html & dist\\${slug}\\index.html`);
    }
  }

  // Pre-render 404.html with noindex so Vercel serves real 404 + noindex on unknown paths
  const notFoundHtml = await renderRoute('/404-not-found');
  const full404 = applySeoToHtml(template, {
    path: '/404',
    ssrAttr: '__404__',
    title: 'Page Not Found | SmartGodown',
    description: 'The requested SmartGodown page could not be found.',
    canonicalUrl: 'https://smartgodown.in/',
    ogImage: 'https://smartgodown.in/screenshots/pos-coil-mtr-upi.png',
    robots: 'noindex, nofollow',
    jsonLd: null,
    appHtml: notFoundHtml,
  });
  fs.writeFileSync(path.join(distDir, '404.html'), full404, 'utf8');
  console.log('[SSG] Pre-rendered 404 -> dist\\404.html');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[SSG] Successfully pre-rendered ${ROUTE_SEO_LIST.length} routes + 404.html.`);
}

main().catch((err) => {
  console.error('[SSG ERROR]', err);
  process.exit(1);
});
