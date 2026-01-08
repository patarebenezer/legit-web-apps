// ** React Imports
import { ReactNode } from 'react'

// ** Next Imports
import Head from 'next/head'
import { Router } from 'next/router'
import type { NextPage } from 'next'
import type { AppProps } from 'next/app'

// ** Loader Import
import NProgress from 'nprogress'
import { wrapper } from '@configs/stores'
import { PersistGate } from 'redux-persist/integration/react'
import { Provider } from 'react-redux'
import { Hydrate, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import type { DehydratedState } from '@tanstack/react-query'
// ** Emotion Imports
import { CacheProvider } from '@emotion/react'
import type { EmotionCache } from '@emotion/cache'

// ** Config Imports

import { defaultACLObj } from '@configs/acl'
import themeConfig from '@configs/themeConfig'

// ** Fake-DB Import
import 'src/@fake-db'

// ** Third Party Import
import { Toaster } from 'react-hot-toast'
import 'react-toastify/dist/ReactToastify.css'
import { toast, ToastContainer } from 'react-toastify'

// ** Component Imports
import UserLayout from '@layouts/UserLayout'
import AclGuard from '@core/components/auth/AclGuard'
import ThemeComponent from '@core/theme/ThemeComponent'
import AuthGuard from '@core/components/auth/AuthGuard'
import GuestGuard from '@core/components/auth/GuestGuard'
import WindowWrapper from '@core/components/window-wrapper'
import SelectSiteModal from '@core/components/select-site-modal'

// ** Spinner Import
import Spinner from '@core/components/spinner'

// ** Contexts
import { AuthProvider } from 'src/context/AuthContext'
import { SettingsConsumer, SettingsProvider } from '@core/context/settingsContext'

// ** Styled Components
import ReactHotToast from '@core/styles/libs/react-hot-toast'

// ** Utils Imports
import { createEmotionCache } from '@core/utils/create-emotion-cache'

// ** React Perfect Scrollbar Style
import 'react-perfect-scrollbar/dist/css/styles.css'
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css'

// ** Global css styles
import '../../styles/globals.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false // default: true
    }
  }
})

// ** Extend App Props with Emotion
type PageProps = {
  dehydratedState?: DehydratedState
}

// type ExtendedAppProps = AppProps & {
//   Component: NextPage
//   emotionCache: EmotionCache
// }
type ExtendedAppProps<P = {}> = {
  Component: NextPage
  emotionCache: EmotionCache
} & AppProps<P>

type GuardProps = {
  authGuard: boolean
  guestGuard: boolean
  children: ReactNode
}

const clientSideEmotionCache = createEmotionCache()

// ** Pace Loader
if (themeConfig.routingLoader) {
  Router.events.on('routeChangeStart', () => {
    NProgress.start()
  })
  Router.events.on('routeChangeError', () => {
    NProgress.done()
  })
  Router.events.on('routeChangeComplete', () => {
    NProgress.done()
  })
}

const Guard = ({ children, authGuard, guestGuard }: GuardProps) => {
  if (guestGuard) {
    return <GuestGuard fallback={<Spinner />}>{children}</GuestGuard>
  } else if (!guestGuard && !authGuard) {
    return <>{children}</>
  } else {
    return <AuthGuard fallback={<Spinner />}>{children}</AuthGuard>
  }
}

// const noop = () => {};

// if (process.env.NODE_ENV !== 'development') {
//   console.log = noop;
//   console.warn = noop;
//   console.error = noop;
// }

// ** Configure JSS & ClassName
const App = (_props: ExtendedAppProps<PageProps>) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = _props
  const { store, props } = wrapper.useWrappedStore(pageProps)

  // Variables
  const getLayout = Component.getLayout ?? (page => <UserLayout>{page}</UserLayout>)

  const setConfig = Component.setConfig ?? undefined

  const authGuard = Component?.authGuard ?? true

  const guestGuard = Component?.guestGuard ?? false

  const aclAbilities = Component?.acl ?? defaultACLObj

  return (
    <Provider store={store}>
      <PersistGate persistor={store.__PERSISTOR}>
        <CacheProvider value={emotionCache}>
          <Head>
            <title>{`${themeConfig.templateName} - Legit Group Backoffice`}</title>
            <meta name='description' content={`${themeConfig.templateName} – Legit Group Backoffice`} />
            <meta name='keywords' content='Legit Group Backoffice' />
            <meta name='viewport' content='initial-scale=1, width=device-width' />
          </Head>
          <QueryClientProvider client={queryClient}>
            <Hydrate state={pageProps.dehydratedState}>
              <ReactQueryDevtools initialIsOpen={false} />
              <AuthProvider>
                <SettingsProvider {...(setConfig ? { pageSettings: setConfig() } : {})}>
                  <SettingsConsumer>
                    {({ settings }) => {
                      return (
                        <ThemeComponent settings={settings}>
                          <WindowWrapper>
                            <Guard authGuard={authGuard} guestGuard={guestGuard}>
                              <AclGuard aclAbilities={aclAbilities} guestGuard={guestGuard}>
                                {getLayout(<Component {...props} />)}
                                <SelectSiteModal />
                              </AclGuard>
                            </Guard>
                          </WindowWrapper>

                          <ReactHotToast>
                            <Toaster
                              position={settings.toastPosition}
                              toastOptions={{ className: 'react-hot-toast' }}
                            />
                          </ReactHotToast>
                          <ToastContainer
                            enableMultiContainer
                            containerId={'A'}
                            position={toast.POSITION.BOTTOM_LEFT}
                            theme='colored'
                          />
                          <ToastContainer
                            enableMultiContainer
                            containerId={'B'}
                            position={toast.POSITION.TOP_RIGHT}
                            theme='colored'
                          />
                          <ToastContainer
                            enableMultiContainer
                            containerId={'C'}
                            position={toast.POSITION.BOTTOM_CENTER}
                            theme='colored'
                          />
                        </ThemeComponent>
                      )
                    }}
                  </SettingsConsumer>
                </SettingsProvider>
              </AuthProvider>{' '}
            </Hydrate>
          </QueryClientProvider>
        </CacheProvider>
      </PersistGate>
    </Provider>
  )
}

export default App
