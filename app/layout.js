import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Himanshu | Senior Software Engineer',
  description: 'Himanshu, a full-stack software engineer in Pittsburgh with 6+ years building Java, Spring Boot, React and AWS systems for fintech, logistics and telecom.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
