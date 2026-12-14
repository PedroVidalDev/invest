import { GuestGuard } from '@/guards/GuestGuard'
import { Login } from '@/screens/Login'

export default function LoginPage() {
  return (
    <GuestGuard>
      <Login />
    </GuestGuard>
  )
}
