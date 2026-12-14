import { GuestGuard } from '@/guards/GuestGuard'
import { Login } from '@/screens/Login'

export default function HomePage() {
  return (
    <GuestGuard>
      <Login />
    </GuestGuard>
  )
}
