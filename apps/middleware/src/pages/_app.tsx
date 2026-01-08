import Head from 'next/head';
import { Router } from 'next/router';
import type { NextPage } from 'next';
import type { AppProps } from 'next/app';
import NProgress from 'nprogress';
import { DehydratedState, Hydrate, QueryClient, QueryClientConfig, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { CacheProvider } from '@emotion/react';
import type { EmotionCache } from '@emotion/cache';
import themeConfig from '@configs/themeConfig';
import { Toaster } from 'react-hot-toast';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';
import UserLayout from '@src/layouts/UserLayout';
import ThemeComponent from '@core/theme/ThemeComponent';
import WindowWrapper from '@core/components/window-wrapper';
import { SettingsConsumer, SettingsProvider } from '@core/context/settingsContext';
import ReactHotToast from '@core/styles/libs/react-hot-toast';
import { createEmotionCache } from '@core/utils/create-emotion-cache';
import GuestGuard from '@core/components/auth/GuestGuard';

// styles
import 'react-perfect-scrollbar/dist/css/styles.css';
import '../../styles/globals.css';
import AuthGuard from '@src/core/components/auth/AuthGuard';
import FallbackSpinner from '@src/core/components/spinner';
import { ReactNode } from 'react';

const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false
    }
  }
};

const queryClient = new QueryClient(queryClientConfig);

type PageProps = {
  dehydratedState?: DehydratedState
};

type ExtendedAppProps<P = object> = {
  Component: NextPage
  emotionCache: EmotionCache
} & AppProps<P>;

type GuardProps = {
  authGuard: boolean
  guestGuard: boolean
  children: ReactNode
};

const clientSideEmotionCache = createEmotionCache();

// ** Pace Loader
if (themeConfig.routingLoader) {
  Router.events.on('routeChangeStart', () => {
    NProgress.start();
  });
  Router.events.on('routeChangeError', () => {
    NProgress.done();
  });
  Router.events.on('routeChangeComplete', () => {
    NProgress.done();
  });
}

const Guard = ({ children, authGuard, guestGuard }: GuardProps) => {
  if (guestGuard) {
    return <GuestGuard fallback={<FallbackSpinner />}>{children}</GuestGuard>;
  } else if (!guestGuard && !authGuard) {
    return <>{children}</>;
  } else {
    return <AuthGuard fallback={<FallbackSpinner />}>{children}</AuthGuard>;
  }
};

// ** Configure JSS & ClassName
const App = (_props: ExtendedAppProps & PageProps) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps, dehydratedState } = _props;

  // Variables
  const getLayout = Component.getLayout ?? (page => <UserLayout>{page}</UserLayout>);

  const setConfig = Component.setConfig ?? undefined;

  const authGuard = Component?.authGuard ?? true;

  const guestGuard = Component?.guestGuard ?? false;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>{`${themeConfig.templateName} - Backoffice`}</title>
        <meta name='description' content={`${themeConfig.templateName}`} />
        <meta name='keywords' content='middleware' />
        <meta name='viewport' content='initial-scale=1, width=device-width' />
      </Head>
      <QueryClientProvider client={queryClient}>
        <Hydrate state={dehydratedState}>
          <ReactQueryDevtools initialIsOpen={false} />
          <SettingsProvider {...(setConfig ? { pageSettings: setConfig() } : {})}>
            <SettingsConsumer>
              {({ settings }) => {
                return (
                  <ThemeComponent settings={settings}>
                    <WindowWrapper>
                      <Guard authGuard={authGuard} guestGuard={guestGuard}>
                        {getLayout(<Component {...pageProps} />)}
                      </Guard>
                    </WindowWrapper>
                    <ReactHotToast>
                      <Toaster position={settings.toastPosition} toastOptions={{ className: 'react-hot-toast' }} />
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
                );
              }}
            </SettingsConsumer>
          </SettingsProvider>
        </Hydrate>
      </QueryClientProvider>
    </CacheProvider>
  );
};

export default App;
