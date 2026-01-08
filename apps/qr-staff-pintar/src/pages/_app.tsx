import React, { useEffect, useState } from 'react';
import type { AppProps } from 'next/app';
import '@src/styles/globals.css';
import '@src/styles/colors.css';
import {
  QueryClient,
  QueryClientConfig,
  QueryClientProvider
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Head from 'next/head';
import { LoadingBar } from '@src/components';

const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false
    }
  }
};

const queryClient = new QueryClient(queryClientConfig);

const MyApp = ({ Component, pageProps }: AppProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 700);
  }, []);

  if (isLoading)
    return (
      <div className="h-screen w-screen flex justify-center items-center bg-fooma-primary">
        <div className="w-96">
          <LoadingBar />
        </div>
      </div>
    );

  return (
    <QueryClientProvider client={queryClient}>
      <Head>
        <title>Staff Pintar</title>
      </Head>
      <Component {...pageProps} />
      <ReactQueryDevtools initialIsOpen={false} />
      <ToastContainer
        position="bottom-center"
        autoClose={1600}
        hideProgressBar
        newestOnTop={false}
        closeButton={false}
        icon={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </QueryClientProvider>
  );
};

export default MyApp;
