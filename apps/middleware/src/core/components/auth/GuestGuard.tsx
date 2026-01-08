// ** React Imports
import { UsersType } from '@middleware/types';
import { STORAGE_KEYS, storage } from '@middleware/utils';
import { useRouter } from 'next/router';
import { useEffect, ReactNode, ReactElement } from 'react';

interface GuestGuardProps {
  children: ReactNode
  fallback: ReactElement | null
}

const GuestGuard = (props: GuestGuardProps) => {
  const { children, fallback } = props;
  const router = useRouter();
  const accessToken: UsersType.AuthTokenType | null = storage.getStorage(STORAGE_KEYS.AUTH_TOKEN);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    if (accessToken) {
      router.replace('/home');
    }
  }, [accessToken, router]);

  if (accessToken) {
    return fallback;
  }

  return <>{children}</>;
};

export default GuestGuard;
