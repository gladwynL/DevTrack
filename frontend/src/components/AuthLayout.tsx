import type { ReactNode } from 'react'
import { STATUS_OPTIONS } from '../constants/issue'
import { Brand } from './Brand'

interface AuthLayoutProps {
  title: string
  children: ReactNode
}

/** Sign-in and registration: a route sign showing the issue workflow beside the form. */
export function AuthLayout({ title, children }: AuthLayoutProps) {
  return (
    <div className="auth-page">
      <header className="auth-sign">
        <Brand />
        <ol className="auth-route" aria-hidden="true">
          {STATUS_OPTIONS.map((option) => (
            <li key={option.value} className={`auth-stop auth-stop-${option.value}`}>
              {option.label}
            </li>
          ))}
        </ol>
      </header>
      <main className="auth-main">
        <div className="auth-form-column">
          <h1>{title}</h1>
          {children}
        </div>
      </main>
    </div>
  )
}
