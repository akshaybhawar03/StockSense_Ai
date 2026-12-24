import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './app/App.tsx';
import { normalizeRoutePath } from './data/seoMeta';
import './styles/index.css';

const container = document.getElementById('root')!;
const hasSsrMarkup =
  container.children.length > 0 && !container.innerHTML.includes('<!--ssr-outlet-->');
const ssrRoute = container.getAttribute('data-ssr-route');
const currentRoute = normalizeRoutePath(window.location.pathname);

if (hasSsrMarkup && ssrRoute !== null && ssrRoute === currentRoute) {
  hydrateRoot(container, <App />);
} else {
  container.innerHTML = '';
  createRoot(container).render(<App />);
}
