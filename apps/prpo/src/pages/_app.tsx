// ** React Imports
import { ReactNode } from 'react'

// ** Next Imports
import Head from 'next/head'
import { Router, useRouter } from 'next/router'
import type { NextPage } from 'next'
import type { AppProps } from 'next/app'

// ** Loader Import
import NProgress from 'nprogress'
import { wrapper } from '@configs/store'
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

// ** Global css styles
import '../../styles/globals.css'
import { CircularProgress } from '@mui/material'

const queryClient = new QueryClient()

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

const noop = () => {}

if (process.env.NODE_ENV !== 'development') {
  console.log = noop
  console.warn = noop
  console.error = noop
}

const urlListPath = [
  {
    url: '/login',
    title: 'Login'
  },
  {
    url: '/home',
    title: 'Home'
  },
  {
    url: '/masterdata/item',
    title: 'Master Item'
  },
  {
    url: '/masterdata/vendor',
    title: 'Master Vendor'
  },
  {
    url: '/masterdata/vendor-contract',
    title: 'Master Vendor Contract'
  },
  {
    url: '/masterdata/outlet',
    title: 'Master Outlet'
  },
  {
    url: '/masterdata/approvalmatrix',
    title: 'Master Approval Matrix'
  },
  {
    url: '/purchase-requisition/convert',
    title: 'Convert PO'
  },
  {
    url: '/purchase-order/report',
    title: 'PO Report'
  },
  {
    url: '/purchase-order',
    title: 'PO Head'
  },
  {
    url: '/purchase-order/[poId]',
    title: 'PO Lines'
  },
  {
    url: '/update-vendor',
    title: 'Inbox'
  },
  {
    url: '/update-vendor/detail/[requisitionId]',
    title: 'Inbox Detail'
  },
  {
    url: '/rfq',
    title: 'RFQ Generate'
  },
  {
    url: '/rfq/approval',
    title: 'RFQ Approval'
  },
  {
    url: '/rfq/generate/[requisitionId]',
    title: 'RFQ Generate'
  },
  {
    url: '/rfq/generate/lines/[requisitionId]',
    title: 'RFQ Lines'
  },
  {
    url: '/rfq/generate/lines',
    title: 'RFQ Lines'
  },
  {
    url: '/rfq/vendor-selection/[rfqId]',
    title: 'RFQ Vendor Selection'
  },
  {
    url: '/purchase-requisition',
    title: 'PR Head'
  },
  {
    url: '/purchase-requisition/lines/[requisitionId]',
    title: 'PR Lines'
  },
  {
    url: '/purchases-requisitions-history',
    title: 'PR History'
  },
  {
    url: '/purchases-requisitions-history/lines/[requisitionId]',
    title: 'PR Lines History'
  },
  {
    url: '/purchase-requisition/report',
    title: 'PR Report'
  },
  {
    url: '/inbox-approval',
    title: 'Inbox Approval'
  },
  {
    url: '/inbox-approval/detail/[requisitionId]',
    title: 'Inbox Detail Approval'
  },
  {
    url: '/menu-security',
    title: 'Group Menu Security'
  },
  {
    url: '/settings/menu',
    title: 'Settings Menu'
  },
  {
    url: '/settings/warehouse',
    title: 'Settings Warehouse'
  },
  {
    url: '/purchase-order/sync-po',
    title: 'Sync PO'
  },
  {
    url: '/purchase-order/sync-po/lines',
    title: 'Sync PO Lines'
  }
]

// ** Configure JSS & ClassName
const App = (_props: ExtendedAppProps<PageProps>) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = _props
  const { store, props } = wrapper.useWrappedStore(pageProps)

  const router = useRouter()
  const titlePath = urlListPath.find((e: any) => e.url === router.pathname)
  // console.log('routerpath', router.pathname)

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
            <title>{`${titlePath?.title === undefined ? 'SABRE' : titlePath?.title} - Externalize PR/PO`}</title>
            <meta name='description' content={`${themeConfig.templateName} – Externalize PR/PO`} />
            <meta name='keywords' content='SABRE Externalize PR/PO' />
            <meta name='viewport' content='initial-scale=1, width=device-width' />
          </Head>
          <QueryClientProvider client={queryClient}>
            <Hydrate state={pageProps.dehydratedState}>
              <ReactQueryDevtools initialIsOpen={false} />
              <AuthProvider>
                <div className='loadingScreen'>
                  <CircularProgress sx={{ color: 'black' }} />
                </div>
                <SettingsProvider {...(setConfig ? { pageSettings: setConfig() } : {})}>
                  <SettingsConsumer>
                    {({ settings }) => {
                      return (
                        <ThemeComponent settings={settings}>
                          <WindowWrapper>
                            <Guard authGuard={authGuard} guestGuard={guestGuard}>
                              <AclGuard aclAbilities={aclAbilities} guestGuard={guestGuard}>
                                {getLayout(<Component {...props} />)}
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
