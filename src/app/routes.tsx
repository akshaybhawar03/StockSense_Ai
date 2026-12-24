import { Navigate, type RouteObject } from 'react-router';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Pricing } from './pages/Pricing';
import { HowItWorks } from './pages/HowItWorks';
import { Calculator } from './pages/Calculator';
import { Compare } from './pages/Compare';
import { Contact } from './pages/Contact';
import { PrivacyPolicy, TermsOfService } from './pages/LegalPages';
import { NotFound } from './pages/NotFound';
import {
  ElectricalShopPage,
  HardwarePlumbingPage,
  DeliveryChallanPage,
  OfflineBillingPage,
} from './components/NicheLandingPage';

export const routeObjects: RouteObject[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'features', Component: Features },
      { path: 'pricing', Component: Pricing },
      { path: 'guide', Component: HowItWorks },
      { path: 'how-it-works', element: <Navigate to="/guide" replace /> },
      { path: 'calculator', Component: Calculator },
      { path: 'compare', Component: Compare },
      { path: 'contact', Component: Contact },
      { path: 'privacy', Component: PrivacyPolicy },
      { path: 'terms', Component: TermsOfService },
      { path: 'electrical-shop-billing-software', Component: ElectricalShopPage },
      { path: 'hardware-plumbing-billing-software', Component: HardwarePlumbingPage },
      { path: 'delivery-challan-gst-invoice-software', Component: DeliveryChallanPage },
      { path: 'offline-billing-software-without-internet', Component: OfflineBillingPage },
      { path: '*', Component: NotFound },
    ],
  },
];
