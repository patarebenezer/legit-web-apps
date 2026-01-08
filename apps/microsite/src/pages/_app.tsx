/* eslint-disable promise/catch-or-return */
/* eslint-disable promise/always-return */
import React, { useEffect } from 'react'
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3'
import { AnimatePresence } from 'framer-motion'
import { wrapper } from '@configs/Store'
import { useRouter } from 'next/router'
import { Provider } from 'react-redux'
import { appWithTranslation } from 'next-i18next'
import { GoogleAnalytics } from 'nextjs-google-analytics'

import { DefaultSeo } from 'next-seo'
import SEO from '../../next-seo.config'

import '@styles/_global.css'
import Bootstrap from '@bootstraps/pages'
import { PersistGate } from 'redux-persist/integration/react'

const MyApp = ({ Component, ...rest }: any) => {
  const { store, props } = wrapper.useWrappedStore(rest)
  const router = useRouter()

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // dispatch(userHistoryPathUrl(url));
      console.log('url', url)
    }

    router.events.on('routeChangeComplete', handleRouteChange)

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  useEffect(() => {
    import('react-facebook-pixel')
      .then(x => x.default)
      .then(ReactPixel => {
        ReactPixel.init('304670003630064')
        ReactPixel.pageView()
        router.events.on('routeChangeComplete', () => {
          ReactPixel.pageView()
        })
      })
  }, [router.events])

  return (
    <Provider store={store}>
      <PersistGate persistor={store.__PERSISTOR}>
        <AnimatePresence mode='wait' initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <GoogleReCaptchaProvider
            reCaptchaKey='6LdF7iAiAAAAADuFlM5ev7Lhr7UNdEgjChwWsLQ9'
            scriptProps={{ async: true }}
          >
            <Bootstrap>
              <GoogleAnalytics trackPageViews />
              <DefaultSeo {...SEO} />
              <Component {...props.pageProps} />
            </Bootstrap>
          </GoogleReCaptchaProvider>
        </AnimatePresence>
      </PersistGate>
    </Provider>
  )
}

export default appWithTranslation(MyApp)
