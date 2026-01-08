// ** React Imports
import { ReactNode, useEffect, useState } from 'react'

// ** Next Import
import Link from 'next/link'

// ** MUI Components
import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import Box, { BoxProps } from '@mui/material/Box'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'

// ** Layout Import
import BlankLayout from '@core/layouts/BlankLayout'

// ** Demo Imports
import FooterIllustrations from 'src/views/pages/misc/FooterIllustrations'
import { useRouter } from 'next/router'
import Spinner from '@core/components/spinner'

// ** Styled Components
const BoxWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  width: '90vw',
  [theme.breakpoints.down('sm')]: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    width: '90vw'
  }
}))

const Img = styled('img')(({ theme }) => ({
  width: '30%',
  height: 400,
  marginTop: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    width: '60%',
    height: 400
  },
  [theme.breakpoints.down('sm')]: {
    marginTop: theme.spacing(1),
    width: '100%',
    height: 300,
    marginBottom: 20
  }
}))

const RfqApprovalSuccess = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const rfqToken = useAppSelector((state: any) => state?.auth?.rfq_token)
  const [backToApps, setBackToApps] = useState<boolean>(false)

  useEffect(() => {
    rfqToken?.token === '' && router.push('/')
    // if (!backToApps) {
    //   setTimeout(() => {
    //     dispatch(CoreAuthActions.authSetClearRfqToken())
    //     router.push('/')
    //   }, 10000)
    // }
  }, [])

  return (
    <>
      {rfqToken?.token === '' ? (
        <Spinner />
      ) : (
        <Box className='content-center'>
          <Box>
            <BoxWrapper sx={{}}>
              <Img
                alt='error-illustration'
                src={router.query?.action === 'Approved' ? '/images/success-submit.png' : '/images/failure-submit.png'}
              />
              <Box sx={{ my: 'auto', px: 5 }}>
                <Typography variant='h4' sx={{ mb: 7 }}>
                  {`${router.query?.rfq_num} is ${router.query?.action}`}
                  <span style={{ display: 'block', fontSize: '1.3rem' }}>Thank You for Submitted.</span>
                </Typography>
                <Link passHref href='/'>
                  <Button
                    component='a'
                    variant='contained'
                    sx={{ px: 5.5 }}
                    onClick={() => {
                      dispatch(CoreAuthActions.authSetClearRfqToken())
                      setBackToApps(!backToApps)
                    }}
                  >
                    Back to Apps
                  </Button>
                </Link>
              </Box>
            </BoxWrapper>
          </Box>
          <FooterIllustrations image='/images/pages/misc-404-object.png' />
        </Box>
      )}
    </>
  )
}

RfqApprovalSuccess.guestGuard = true
RfqApprovalSuccess.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

export default RfqApprovalSuccess
