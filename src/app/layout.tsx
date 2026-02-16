import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LocalDoc Grep - Private Document Search',
  description: 'Browser-based tool to search and analyze large text document dumps without uploading to servers',
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  themeColor: '#022c22',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">
        <div className="aurora-bg" />
        {children}
      </body>
    </html>
  )
}