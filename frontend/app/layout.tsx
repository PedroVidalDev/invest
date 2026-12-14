import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import { AuthProvider } from '@/contexts/AuthContext/provider'
import { ThemeProvider } from '@/contexts/ThemeContext/provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Invest — Seu futuro financeiro começa agora',
  description:
    'Acompanhe sua carteira, operações, alertas de mercado e evolução patrimonial em um só lugar.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang='pt-BR' data-theme='dark' className={inter.variable}>
      <body className='bg-canvas text-foreground min-h-screen font-sans antialiased'>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
