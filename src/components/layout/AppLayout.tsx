import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-app-shell">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
