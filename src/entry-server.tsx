import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routeObjects } from './app/routes';
import { SITE_CONFIG } from './config/site';
export { ROUTE_SEO_LIST, buildJsonLdGraph, getCanonicalUrl } from './data/seoMeta';

const handler = createStaticHandler(routeObjects);

export async function renderRoute(routePath: string): Promise<string> {
  const targetUrl = new URL(routePath, SITE_CONFIG.domain);
  const request = new Request(targetUrl.toString(), { method: 'GET' });
  const context = await handler.query(request);

  if (context instanceof Response) {
    return '';
  }

  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToString(<StaticRouterProvider router={router} context={context} />);
}
