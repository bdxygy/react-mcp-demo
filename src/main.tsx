import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import DashboardPage from './pages/DashboardPage.tsx'
import QACADashboardPage from './pages/QACADashboardPage.tsx'
import TelkomselPage from './pages/TelkomselPage.tsx'
import Register from './pages/Register.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [],
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/dashboard',
    element: <QACADashboardPage />,
  },
  {
    path: '/dashboard/backlog',
    element: <DashboardPage />,
  },
  {
    path: '/telkomsel',
    element: <TelkomselPage />,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
