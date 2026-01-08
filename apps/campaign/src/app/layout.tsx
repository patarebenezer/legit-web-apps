import { Metadata } from 'next'
import { satoshi } from '@/configs/font'
import { DEFAULT_METADATA } from '@/configs/seo'

import './globals.css'

export const metadata: Metadata = { ...DEFAULT_METADATA }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={satoshi.className}>
      <body className='bg-[#060D2C]'>{children}</body>
    </html>
  )
}
