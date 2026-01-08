// ** React Imports
import { ReactNode, ReactElement, useEffect, useState } from 'react'

// ** Next Imports
import { useRouter } from 'next/router'

// ** Hooks Import
// import { useAuth } from '@hooks/useAuth'
import { useAppSelector } from '@hooks/useStore'

// import { CoreAuthActions } from '@prpo/auth'
// import { store } from '@configs/store'
import { Button, Dialog, DialogContent, Grid, Typography } from '@mui/material'

interface AuthGuardProps {
  children: ReactNode
  fallback: ReactElement | null
}

const AuthGuard = (props: AuthGuardProps) => {
  const { children, fallback } = props
  // const auth = useAuth()
  const router = useRouter()
  const authRedux = useAppSelector(state => state.auth)
  // console.log('AuthGuard', auth)
  // console.log('authRedux', authRedux)
  const [modalInformation, setModalInformation] = useState<boolean>(false)

  let listMenu: string[] = ['/']
  authRedux?.userData?.user_menu?.map((e: any) => {
    e.menu_url !== '#' && listMenu.push(e.menu_url)
    e.sub_menu?.map((submenu: any) => {
      listMenu.push(submenu.menu_url)
    })
  })
  const userAccessMenu = listMenu?.some(v => window.location.pathname.includes(v))

  useEffect(
    () => {
      if (!router.isReady) {
        return
      }

      if (!authRedux.isLogin) {
        if (router.asPath !== '/') {
          router.replace({
            pathname: '/login',
            query: { returnUrl: router.asPath }
          })
        } else {
          router.replace('/login')
        }
      } else {
        if (!userAccessMenu) {
          router.replace('/home')
          setModalInformation(true)
          // store.dispatch(CoreAuthActions.authLogout({}))
          // router.reload()
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.route]
  )

  if (!authRedux.isLogin) {
    return fallback
  }

  return (
    <>
      {children}
      <Dialog open={modalInformation} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <Grid>
          <DialogContent>
            <Grid item xs={12} sx={{ textAlign: 'center' }}>
              <Typography sx={{ fontSize: '1.2rem', fontWeight: '600', color: '#FF4D49' }}>
                You do not have sufficient permission to access this page.
              </Typography>
              <Typography sx={{ mb: 3, fontSize: '1.05rem' }}>Please login with another account</Typography>
            </Grid>
            <Grid item xs={12} sx={{ display: 'flex', marginTop: 5, justifyContent: 'center', gap: 3 }}>
              <>
                <Button
                  type='button'
                  color='secondary'
                  variant='outlined'
                  size='small'
                  onClick={() => {
                    setModalInformation(false)
                  }}
                >
                  Ok
                </Button>
              </>
            </Grid>
          </DialogContent>
        </Grid>
      </Dialog>
    </>
  )
}

export default AuthGuard
