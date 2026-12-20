import { lazy, Suspense } from 'react'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import { ParticipantProvider } from './context/ParticipantContext'
import { FullScreenLoader } from './components/ui/Loader'
import WelcomePage from './pages/WelcomePage'
import ChecklistPage from './pages/ChecklistPage'
import NotFoundPage from './pages/NotFoundPage'

// El panel se carga aparte: los participantes nunca descargan su código.
const AdminPage = lazy(() => import('./pages/admin/AdminPage'))

// VITE_ROUTER=hash se usa para la vista previa (hosting sin reescritura de rutas).
const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <Routes>
          <Route
            path="/admin"
            element={
              <Suspense fallback={<FullScreenLoader />}>
                <AdminPage />
              </Suspense>
            }
          />
          <Route
            path="/*"
            element={
              <ParticipantProvider>
                <Routes>
                  <Route index element={<WelcomePage />} />
                  <Route path="mi-maleta" element={<ChecklistPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </ParticipantProvider>
            }
          />
        </Routes>
      </ToastProvider>
    </Router>
  )
}
