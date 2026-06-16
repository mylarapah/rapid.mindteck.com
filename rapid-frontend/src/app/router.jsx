import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '../config/routes'

const MainLayout = lazy(() => import('../layouts/MainLayout'))
const HomePage = lazy(() => import('../features/home/pages/HomePage'))
const FeaturesPage = lazy(() => import('../features/features/pages/FeaturesPage'))
const SolutionsPage = lazy(() => import('../features/solutions/pages/SolutionsPage'))
const ResourcesPage = lazy(() => import('../features/resources/pages/ResourcesPage'))
const SupportPage = lazy(() => import('../features/support/pages/SupportPage'))
const SignInPage = lazy(() => import('../features/auth/pages/SignInPage'))
const SignupPage = lazy(() => import('../features/auth/pages/SignupPage'))

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'solutions', element: <SolutionsPage /> },
      { path: 'resources', element: <ResourcesPage /> },
      { path: 'support', element: <SupportPage /> },
      { path: 'sign-in', element: <SignInPage /> },
    ],
  },
  {
    path: ROUTES.SIGN_UP,
    element: <SignupPage />,
  },
])

export default router
