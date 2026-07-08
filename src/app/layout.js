import { Poppins, Inter } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Amina Islam Meem - Full Stack Developer & Competitive Programmer',
    template: '%s | Amina Islam Meem',
  },
  description:
    'Portfolio of Amina Islam Meem - Passionate Full Stack Developer and Competitive Programmer specializing in React, Next.js, Node.js, and algorithmic problem solving.',
  keywords: [
    'Amina Islam Meem',
    'Full Stack Developer',
    'Competitive Programmer',
    'React Developer',
    'Next.js Developer',
    'Web Developer',
    'Codeforces',
    'CodeChef',
    'Portfolio',
    'Bangladesh Developer',
  ],
  authors: [{ name: 'Amina Islam Meem', url: 'https://github.com/amina-islam-meem' }],
  creator: 'Amina Islam Meem',
  publisher: 'Amina Islam Meem',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: 'Amina Islam Meem - Full Stack Developer & Competitive Programmer',
    description:
      'Portfolio of Amina Islam Meem - Passionate Full Stack Developer and Competitive Programmer',
    siteName: 'Amina Islam Meem Portfolio',
    images: [
      {
        url: '/images/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Amina Islam Meem Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amina Islam Meem - Full Stack Developer & Competitive Programmer',
    description:
      'Portfolio of Amina Islam Meem - Passionate Full Stack Developer and Competitive Programmer',
    creator: '@your_twitter_handle',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={`${poppins.className} antialiased`}>{children}</body>
    </html>
  )
}