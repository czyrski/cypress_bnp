import NavBar from './components/NavBar'
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin', 'latin-ext'] })

export const metadata = {
  title: 'Igorlab — pracownia testowania',
  description: 'Aplikacja do nauki testowania interfejsów w Cypress',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body className={inter.className}>
        <div className="app-shell">
          <NavBar />
          <div className="app-content">{children}</div>
        </div>
      </body>
    </html>
  )
}
