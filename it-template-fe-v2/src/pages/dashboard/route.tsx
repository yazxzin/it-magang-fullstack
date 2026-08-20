import { Suspense } from 'react';
import { Outlet, RouteObject } from 'react-router-dom';
// auth
import { AuthGuard, RoleBasedGuard } from 'src/auth/guard';
// layouts
// components
import { LoadingScreen } from 'src/components/loading-screen';
import { rolePTPL } from 'src/config-global';
import DashboardLayout from './layout';
import OverviewAnalyticsPage from './analytics';

// ----------------------------------------------------------------------

export const dashboardRoutes: RouteObject[] = [
  {
    id: 'dashboard',
    path: 'dashboard',
    element: (
      <AuthGuard>
        <DashboardLayout>
          <Suspense fallback={<LoadingScreen />}>
            <RoleBasedGuard hasContent roles={rolePTPL} isRoute>
              <Outlet />
            </RoleBasedGuard>
          </Suspense>
        </DashboardLayout>
      </AuthGuard>
    ),
    children: [
      { element: <OverviewAnalyticsPage />, index: true },
      //   { path: 'realization', element: <PagePostCreation /> },
      //   { path: 'realization/:id', element: <PagePostDetail /> },
    ],
  },
];
