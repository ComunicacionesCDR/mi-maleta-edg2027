import { useEffect, useState } from 'react'
import { adminApi, type AdminUser } from '../../services'
import { FullScreenLoader } from '../../components/ui/Loader'
import AdminLoginPage from './AdminLoginPage'
import AdminDashboardPage from './AdminDashboardPage'

/** Protege el panel: solo usuarios con documento en /admins/{uid}. */
export default function AdminPage() {
  const [admin, setAdmin] = useState<AdminUser | null | undefined>(undefined)
  useEffect(() => adminApi.onAdminChange(setAdmin), [])
  if (admin === undefined) return <FullScreenLoader label="Verificando acceso…" />
  return admin ? <AdminDashboardPage admin={admin} /> : <AdminLoginPage />
}
