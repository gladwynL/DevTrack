import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'
import { LoginForm } from '../features/auth/LoginForm'

export function LoginPage() {
  return (
    <AuthLayout title="Sign in to your account">
      <LoginForm />
      <p className="auth-switch">
        Don&apos;t have an account? <Link to="/register">Create one</Link>
      </p>
    </AuthLayout>
  )
}
