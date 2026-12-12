import './globals.css'
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] })

import { profile } from '../lib/content'

const title = `${profile.name} | ${profile.role}`
const description = profile.intro

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: `${profile.name}'s portfolio`, type: 'profile', locale: 'en_US', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

// Set the theme before paint so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-[#fbfaf7] font-sans text-zinc-700 antialiased dark:bg-zinc-950 dark:text-zinc-300 selection:bg-accent-300/40">
        {children}
      </body>
    </html>
  )
}
