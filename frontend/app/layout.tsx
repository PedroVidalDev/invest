import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import { AuthProvider } from '@/contexts/AuthContext/provider'
import { LanguageProvider } from '@/contexts/LanguageContext/provider'
import { ThemeProvider } from '@/contexts/ThemeContext/provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('invest@theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`

export const metadata: Metadata = {
  title: 'Invest — Seu futuro financeiro começa agora',
  description:
    'Acompanhe sua carteira, operações, alertas de mercado e evolução patrimonial em um só lugar.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang='pt-BR'
      data-theme='dark'
      suppressHydrationWarning
      className={inter.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className='bg-canvas text-foreground min-h-screen font-sans antialiased'>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>{children}</AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
