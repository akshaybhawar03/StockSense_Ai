import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Pricing } from './pages/Pricing';
import { HowItWorks } from './pages/HowItWorks';
import { Calculator } from './pages/Calculator';
import { Compare } from './pages/Compare';
import { Contact } from './pages/Contact';
import { PrivacyPolicy, TermsOfService } from './pages/LegalPages';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'features', Component: Features },
      { path: 'pricing', Component: Pricing },
      { path: 'guide', Component: HowItWorks },
      { path: 'how-it-works', Component: HowItWorks },
      { path: 'calculator', Component: Calculator },
      { path: 'compare', Component: Compare },
      { path: 'contact', Component: Contact },
      { path: 'privacy', Component: PrivacyPolicy },
      { path: 'terms', Component: TermsOfService },
      { path: '*', Component: Home },
    ],
  },
]);
