import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RR Cashew Industries - Premium Cashews from Kolhapur',
  description: 'Leading cashew manufacturer and supplier in Kolhapur, Maharashtra. Premium quality cashews, export standards, ISO certified.',
  keywords: 'cashew, cashew nuts, Kolhapur cashew, premium cashew, cashew manufacturer, cashew supplier, export quality cashew',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
