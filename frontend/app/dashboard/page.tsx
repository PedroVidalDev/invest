import { AuthGuard } from '@/guards/AuthGuard'
import { Dashboard } from '@/screens/Dashboard'

export default function DashboardPage() {
  return (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  )
}
