import { Poppins } from 'next/font/google'
import './globals.css'
import ThemeProvider from './ThemeProvider'
import Navbar from '@/components/Navbar'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata = {
  title: 'Bilal Mayor Abdillah | InfoProfil',
  description: 'Personal website portfolio modern',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-theme="theme1" suppressHydrationWarning>
      <body className={`${poppins.className} bg-skin-bg text-skin-text transition-colors duration-300`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="py-8 text-center text-sm text-skin-text-muted border-t border-skin-primary/5">
            <p>&copy; 2026 Bilal Mayor Abdillah. All rights reserved.</p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
