// ** MUI Imports
import Grid from '@mui/material/Grid'
import Box, { BoxProps } from '@mui/material/Box'
import { styled, useTheme } from '@mui/material/styles'
import { useSettings } from '@core/hooks/useSettings'
import FooterIllustrationsV2 from 'src/views/pages/auth/FooterIllustrationsV2'

const LoginIllustrationWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  padding: theme.spacing(20),
  paddingRight: '0 !important',
  [theme.breakpoints.down('lg')]: {
    padding: theme.spacing(10)
  }
}))

const LoginIllustration = styled('img')(({ theme }) => ({
  maxWidth: '48rem',
  [theme.breakpoints.down('xl')]: {
    maxWidth: '38rem'
  },
  [theme.breakpoints.down('lg')]: {
    maxWidth: '30rem'
  }
}))

const Home = () => {
  const theme = useTheme()
  const { settings } = useSettings()
  const { skin } = settings
  const imageSource = skin === 'bordered' ? 'auth-v2-login-illustration-bordered' : 'auth-v2-login-illustration'
  return (
    <Grid container spacing={6}>
      <LoginIllustrationWrapper>
        <LoginIllustration
          alt='login-illustration'
          src={`/images/pages/${imageSource}-${theme.palette.mode}.png`}
        />
      </LoginIllustrationWrapper>
      <FooterIllustrationsV2 />
    </Grid>
  )
}

export default Home
