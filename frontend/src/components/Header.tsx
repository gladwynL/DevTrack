import { Link } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthContext'
import { Brand } from './Brand'
import { Button } from './Button'

export function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="app-header">
      <div className="wrap app-header-row">
        <Link to="/dashboard" className="brand-link">
          <Brand />
        </Link>
        {user && (
          <div className="header-user">
            <span className="header-user-name">{user.display_name}</span>
            <Button type="button" variant="ghost" onClick={logout}>
              Log out
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
