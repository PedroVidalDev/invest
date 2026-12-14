import { GuestGuard } from '@/guards/GuestGuard'
import { Register } from '@/screens/Register'

export default function RegisterPage() {
  return (
    <GuestGuard>
      <Register />
    </GuestGuard>
  )
}
