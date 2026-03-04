import type { Metadata } from 'next'
import './globals.css'
import '../styles/transitions.css'

export const metadata: Metadata = {
  title: 'Endfield — Infra IDE for Kubernetes',
  description:
    'Visualize and orchestrate your Kubernetes infrastructure. One-click Helm add-ons, live YAML editing, and a full graph view of your microservices.',
  keywords: ['kubernetes', 'helm', 'infrastructure', 'IDE', 'devops', 'k8s'],
  openGraph: {
    title: 'Endfield — Infra IDE for Kubernetes',
    description: 'One-click infrastructure. Visualized.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning style={{ background: '#08080f' }}>
      <body style={{ background: '#08080f' }}>{children}</body>
    </html>
  )
}
