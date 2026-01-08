// ** MUI Imports
import Box, { BoxProps } from '@mui/material/Box'
import { styled } from '@mui/material/styles'
import { useAppDispatch } from '@hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'
import { useEffect } from 'react'

const LoginIllustrationWrapper = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '90%',
  padding: '5rem'
}))

const LoginIllustration = styled('img')(({ theme }) => ({
  maxWidth: '100%',

  [theme.breakpoints.down('sm')]: {
    maxWidth: '25rem'
  }
}))

const Home = () => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(CoreAuthActions.authSetClearRfqToken())
  }, [dispatch])

  const dataparams = {
    page: 'Home'
  }

  return (
    <>
      <LoginIllustrationWrapper>
        <LoginIllustration alt='login-illustration' src={`/images/homeillustration.svg`} />
      </LoginIllustrationWrapper>
      <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
    </>
  )
}

export default Home
