'use client'

import './globals.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <html lang='en'>
      <QueryClientProvider client={queryClient}>
        <body className='w-screen h-screen bg-scaffold-100'>{children}</body>
      </QueryClientProvider>
    </html>
  )
}
