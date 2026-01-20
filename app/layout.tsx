import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Plombier Tunis – Dépannage Urgent 24/7 | MR PLOMBIER',
  description: 'Plombier professionnel à Tunis. Débouchage, fuite d\'eau, dépannage urgent 24/7. Intervention rapide en 30 minutes.',
  keywords: 'Plombier Tunis, Débouchage, Fuite d\'eau, Dépannage plomberie, plombier urgent, سباكة تونس',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Plombier Tunis – Dépannage Urgent 24/7 | MR PLOMBIER',
    description: 'Plombier professionnel à Tunis. Débouchage, fuite d\'eau, dépannage urgent 24/7. Intervention rapide.',
    type: 'website',
    locale: 'fr_TN',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B3C5D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" dir="ltr">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
