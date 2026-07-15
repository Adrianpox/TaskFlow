import { createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/app/layouts/AppLayout';

import { LoginPage, RegisterPage } from '@/pages/Auth';
import { DashboardPage } from '@/pages/Dashboard';

import { WorkspacePage } from '@/pages/Workspace';
import { WorkspaceDetailsPage } from '@/pages/WorkspaceDetails';

import { ProjectPage } from '@/pages/Project';
import { ProjectsPage } from '@/pages/Projects';

import { BoardPage } from '@/pages/Board/BoardPage';
import { BoardsPage } from '@/pages/Boards';

import { ProtectedRoute } from './ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },

  {
    path: '/register',
    element: <RegisterPage />,
  },

  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        index: true,
        element: <DashboardPage />,
      },

      {
        path: 'workspaces',
        element: <WorkspacePage />,
      },

      {
        path: 'workspaces/:workspaceId',
        element: <WorkspaceDetailsPage />,
      },

      {
        path: 'projects',
        element: <ProjectsPage />,
      },

      {
        path: 'projects/:projectId',
        element: <ProjectPage />,
      },

      {
        path: 'boards',
        element: <BoardsPage />,
      },

      {
        path: 'boards/:boardId',
        element: <BoardPage />,
      },
    ],
  },
]);
