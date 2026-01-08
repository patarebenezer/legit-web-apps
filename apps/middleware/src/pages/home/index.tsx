import { UsersType } from '@middleware/types';
import { STORAGE_KEYS, storage } from '@middleware/utils';
import FallbackSpinner from '@src/core/components/spinner';
import BlankLayout from '@src/core/layouts/BlankLayout';
import { useRouter } from 'next/router';
import React, { ReactNode, useEffect } from 'react';

const Home = () => {
  const router = useRouter();
  const accessToken: UsersType.AuthTokenType | null = storage.getStorage(STORAGE_KEYS.AUTH_TOKEN);

  useEffect(() => {
    setTimeout(() => {
      if (accessToken?.access_token) {
        router.push('/home/dashboard');
      } else {
        router.push('/login');
      }
    }, 2000);
  }, [accessToken, router]);

  return <FallbackSpinner />;
};

Home.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>;
export default Home;
