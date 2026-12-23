import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'
import { RegisterForm } from '../features/auth/RegisterForm'

export function RegisterPage() {
  return (
    <AuthLayout title="Create your account">
      <RegisterForm />
      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
