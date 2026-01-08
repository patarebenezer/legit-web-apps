// ** React Imports
import { ReactNode, ReactElement, useEffect } from 'react'

// ** Next Imports
import { useRouter } from 'next/router'

// ** Hooks Import
// import { useAuth } from '@hooks/useAuth'
import { useAppSelector } from '@hooks/useStore'

interface GuestGuardProps {
  children: ReactNode
  fallback: ReactElement | null
}

const GuestGuard = (props: GuestGuardProps) => {
  const { children, fallback } = props
  // const auth = useAuth()
  const router = useRouter()

  const authRedux: any = useAppSelector(state => state.auth)
  useEffect(() => {
    if (!router.isReady) {
      return
    }

    if (
      authRedux.isLogin &&
      router.pathname !== '/rfq-approval-confirmation' &&
      router.pathname !== '/rfq-approval-success'
    ) {
      router.replace('/home')
    }
  }, [authRedux.isLogin, router])

  if (
    authRedux.isLogin &&
    router.pathname !== '/rfq-approval-confirmation' &&
    router.pathname !== '/rfq-approval-success'
  ) {
    return fallback
  }

  return <>{children}</>
}

export default GuestGuard
