// ** React Imports
import { UsersType } from '@middleware/types';
import { STORAGE_KEYS, storage } from '@middleware/utils';
import { useRouter } from 'next/router';
import { useEffect, ReactNode, ReactElement } from 'react';

// ** Hooks Import
// import { useAuth } from '@hooks/useAuth'

interface AuthGuardProps {
  children: ReactNode
  fallback: ReactElement | null
}

const AuthGuard = (props: AuthGuardProps) => {
  const { children, fallback } = props;
  const router = useRouter();
  const accessToken: UsersType.AuthTokenType | null = storage.getStorage(STORAGE_KEYS.AUTH_TOKEN);
  useEffect(
    () => {
      if (!router.isReady) {
        return;
      }

      if (!accessToken) {
        if (router.asPath !== '/') {
          router.replace({
            pathname: '/login',
            query: { returnUrl: router.asPath }
          });
        } else {
          router.replace('/login');
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.route]
  );

  if (!accessToken) {
    return fallback;
  }

  return <>{children}</>;
};

export default AuthGuard;
