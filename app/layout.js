import NavBar from './components/NavBar'
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin', 'latin-ext'] })

export const metadata = {
  title: 'Szkolenie Cypress',
  description: 'Aplikacja do nauki testowania w Cypress',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body className={inter.className}>
        <NavBar />
        {children}
        </body>
    </html>
  )
}
