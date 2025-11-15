import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'


const _montserrat = Montserrat({ subsets: ["latin"] });



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={_montserrat.className}>
        {children}
      </body>
    </html>
  )
}
