import { Link } from 'react-router-dom'
import { Brand } from '../components/Brand'
import { ArrowLeftIcon } from '../components/Icons'

export function NotFoundPage() {
  return (
    <main className="not-found">
      <Brand />
      <h1>Page not found</h1>
      <p>
        <Link to="/dashboard" className="sign-link">
          <ArrowLeftIcon />
          Return to dashboard
        </Link>
      </p>
    </main>
  )
}
