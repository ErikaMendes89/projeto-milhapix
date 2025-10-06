import '../globals.css'
import { Header } from '../components/Header'
import { OfferProvider } from '../contexts/OfferContext'
import { ToastProvider } from '../components/Toast'
import type { ReactNode } from 'react'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <OfferProvider>
        <Header />
        <main className="animate-fadeIn">{children}</main>
      </OfferProvider>
    </ToastProvider>
  )
}
