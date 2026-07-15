import { createBrowserRouter, Navigate } from 'react-router-dom';

import { DashboardPage } from '@/pages/Dashboard/DashboardPage';
import { LoginPage } from '@/pages/Auth';
import { RegisterPage } from '@/pages/Auth';

import { WorkspacePage } from '@/pages/Workspace/WorkspacePage';
import { ProjectPage } from '@/pages/Project/ProjectPage';
import { BoardPage } from '@/pages/Board/BoardPage';

import { AppLayout } from '@/app/layouts/AppLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },

  {
    path: '/login',
    element: <LoginPage />,
  },

  {
    path: '/register',
    element: <RegisterPage />,
  },

  {
    element: <AppLayout />,

    children: [
      {
        path: '/dashboard',
        element: <DashboardPage />,
      },

      {
        path: '/workspaces/:workspaceId',
        element: <WorkspacePage />,
      },

      {
        path: '/projects/:projectId',
        element: <ProjectPage />,
      },

      {
        path: '/boards/:boardId',
        element: <BoardPage />,
      },
    ],
  },
]);
