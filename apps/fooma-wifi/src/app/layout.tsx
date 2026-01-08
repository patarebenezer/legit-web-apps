'use client'

import './globals.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <html lang='en'>
      <QueryClientProvider client={queryClient}>
        <GoogleReCaptchaProvider reCaptchaKey='6LdF7iAiAAAAADuFlM5ev7Lhr7UNdEgjChwWsLQ9' scriptProps={{ async: true }}>
          <body className='w-screen h-screen bg-scaffold-100'>{children}</body>
        </GoogleReCaptchaProvider>
      </QueryClientProvider>
    </html>
  )
}
