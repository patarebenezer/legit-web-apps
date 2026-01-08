import '@styles/globals.css'
import { AppProps } from 'next/app'
import Head from 'next/head'
import { useState } from 'react'
import { DehydratedState, Hydrate, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Bootstrap from '@bootstraps/pages'
import { GoogleAnalytics } from 'nextjs-google-analytics'
import { ErrorBoundary } from '@components/index'
import { AnimatePresence } from 'framer-motion'
import LogRocket from 'logrocket'
LogRocket.init('yvyiae/fooma-pwa')

type ReactQueryProps = {
  pageProps: {
    dehydratedState: DehydratedState
  }
}

function CustomApp({ Component, pageProps }: AppProps & ReactQueryProps) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <>
      <Head>
        <title>Fooma</title>
        <meta name='viewport' content='initial-scale=1, width=device-width' />
      </Head>
      <main className='app'>
        <QueryClientProvider client={queryClient}>
          <Hydrate state={pageProps.dehydratedState}>
            <ErrorBoundary>
              <AnimatePresence mode='wait' initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
                <Bootstrap>
                  <GoogleAnalytics trackPageViews />
                  <Component {...pageProps} />
                </Bootstrap>
              </AnimatePresence>
            </ErrorBoundary>
          </Hydrate>
        </QueryClientProvider>
      </main>
    </>
  )
}

export default CustomApp
