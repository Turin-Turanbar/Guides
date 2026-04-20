import { createBrowserRouter } from 'react-router';
import { DashboardLayout } from './components/layout/DashboardLayout';
import LandingPage from './pages/LandingPage';
import GuidesPage from './pages/GuidesPage';
import ModeratorPanel from './pages/ModeratorPanel';
import Applications from './pages/Applications';
import Attention from './pages/Attention';
import Certified from './pages/Certified';
import ActivityLog from './pages/ActivityLog';
import Settings from './pages/Settings';
import AdminPanel from './pages/AdminPanel';
import AdminModerators from './pages/AdminModerators';
import AdminContent from './pages/AdminContent';
import AdminFAQ from './pages/AdminFAQ';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/guides',
    Component: GuidesPage,
  },
  {
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
      { index: true, Component: ModeratorPanel },
      { path: 'applications', Component: Applications },
      { path: 'attention', Component: Attention },
      { path: 'certified', Component: Certified },
      { path: 'activity', Component: ActivityLog },
      { path: 'settings', Component: Settings },
      {
        path: 'admin',
        children: [
          { index: true, Component: AdminPanel },
          { path: 'applications', Component: Applications },
          { path: 'attention', Component: Attention },
          { path: 'certified', Component: Certified },
          { path: 'moderators', Component: AdminModerators },
          { path: 'content', Component: AdminContent },
          { path: 'faq', Component: AdminFAQ },
          { path: 'activity', Component: ActivityLog },
          { path: 'settings', Component: Settings },
        ],
      },
    ],
  },
]);