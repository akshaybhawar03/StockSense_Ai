import { useMemo } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { routeObjects } from './routes';

export default function App() {
  const router = useMemo(() => createBrowserRouter(routeObjects), []);
  return <RouterProvider router={router} />;
}
