import { ReactNode } from 'react'
import Head from 'next/head'
import { AnimatePresence, motion } from 'framer-motion'
import { DefaultSeo } from 'next-seo'
import { ApolloProvider } from '@apollo/client'
import { useApollo } from '@/configs/apolloClient'

import LandingPageBase from '@/components/Layouts/LandingPageBase'
import TopProgressBar from '@/components/TopProgressBar'
import type { NextPageWithLayout } from '@/types'
import type { AppProps } from 'next/app'
import DEFAULT_SEO from '../../next-seo.config'

import '@/styles/globals.css'

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
}

const pageVariants = {
  initial: {
    opacity: 0
  },
  enter: {
    opacity: 1,
    transition: {
      duration: 0.3
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
}

export default function MyApp({ Component, pageProps, router }: AppPropsWithLayout) {
  const apolloClient = useApollo(pageProps)
  const getLayout = Component.getLayout || ((page: ReactNode) => <LandingPageBase>{page}</LandingPageBase>)

  return (
    <ApolloProvider client={apolloClient}>
      <DefaultSeo {...DEFAULT_SEO} />
      <Head>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='icon' href='/favicon.ico' />
      </Head>
      <TopProgressBar />
      <AnimatePresence mode='wait'>
        {getLayout(
          <motion.div key={router.route} initial='initial' animate='enter' exit='exit' variants={pageVariants}>
            <Component {...pageProps} />
          </motion.div>
        )}
      </AnimatePresence>
    </ApolloProvider>
  )
}
