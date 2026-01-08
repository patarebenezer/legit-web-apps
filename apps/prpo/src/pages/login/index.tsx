// ** React Imports
import { ReactNode, useEffect, useState } from 'react'

// ** Next Imports

// ** MUI Components
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Box, { BoxProps } from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import useMediaQuery from '@mui/material/useMediaQuery'
import { styled, useTheme } from '@mui/material/styles'
import FormHelperText from '@mui/material/FormHelperText'
// import { GoogleLoginButton } from 'react-social-login-buttons'
import Typography, { TypographyProps } from '@mui/material/Typography'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
// ** Icons Imports
import { Visibility, VisibilityOff } from '@mui/icons-material'
// ** Third Party Imports
import * as yup from 'yup'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { CoreAuthActions } from '@prpo/auth'
import * as utils from '@prpo/utils'

import { useAppDispatch } from '@hooks/useStore'
import useLogin from '@core/hooks/useLogin'

// ** Hooks
import { useAuth } from '@hooks/useAuth'
import { useSettings } from '@core/hooks/useSettings'

// ** Configs
import themeConfig from '@configs/themeConfig'

// ** Layout Import
import BlankLayout from '@core/layouts/BlankLayout'

// ** Demo Imports
import FooterIllustrationsV2 from 'src/views/pages/auth/FooterIllustrationsV2'
import { useRouter } from 'next/router'
import { IconButton, InputAdornment, InputLabel, OutlinedInput } from '@mui/material'

// ** Styled Components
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

const RightWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  width: '100%',
  [theme.breakpoints.up('md')]: {
    maxWidth: 400
  },
  [theme.breakpoints.up('lg')]: {
    maxWidth: 450
  }
}))

const BoxWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  width: '100%',
  [theme.breakpoints.down('md')]: {
    maxWidth: 400
  }
}))

const TypographyStyled = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontWeight: 600,
  letterSpacing: '0.18px',
  marginBottom: theme.spacing(1.5),
  [theme.breakpoints.down('md')]: { marginTop: theme.spacing(8) }
}))

const schema = yup.object().shape({
  user_name: yup.string().required('Username is a required field'),
  user_password: yup.string().required('Password is a required field')
  // password: yup.string().min(6).required()
})

interface FormData {
  user_name: string
  user_password: string
}

const LoginPage = () => {
  // ** Hooks
  const router = useRouter()
  const mutation = useLogin()
  const auth = useAuth()
  const dispatch = useAppDispatch()
  const theme = useTheme()
  const { settings } = useSettings()
  const hidden = useMediaQuery(theme.breakpoints.down('md'))
  const [loaded, setLoaded] = useState(false)
  const cookiesDeviceId = utils.Cookies.getCookie('deviceIDBO')

  //password
  const [showPassword, setShowPassword] = useState(false)
  const [isLoadingAction, setIsLoadingAction] = useState(false)
  const handleClickShowPassword = () => setShowPassword(show => !show)
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  useEffect(() => {
    dispatch(CoreAuthActions.authSetClearRfqToken())

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.addEventListener('load', () => setLoaded(true))
    document.body.appendChild(script)
  }, [])

  // ** Vars
  const { skin } = settings

  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      token: '',
      user_name: '',
      user_password: ''
    },
    mode: 'onBlur',
    resolver: yupResolver(schema)
  })

  const onSubmit = async (params: FormData) => {
    try {
      setIsLoadingAction(true)
      mutation.mutate(
        {
          user_name: params.user_name,
          user_password: params.user_password
        },
        {
          onSuccess(data: any) {
            if (data) {
              const loginData = data?.data
              delete loginData?.result['user_password']

              const payload = loginData?.result
              payload.multitab = [
                {
                  title: 'Home',
                  active: true,
                  link: '/home',
                  id: 1,
                  payload: {}
                }
              ]
              payload.multitab2 = [
                {
                  title: 'Home',
                  payload: {}
                }
              ]

              dispatch(CoreAuthActions.authSetLogin(payload))

              const returnUrl = router.query.returnUrl
              returnUrl && router.push(returnUrl as string)
            }
            setIsLoadingAction(false)
          },
          onError(data: any, err: any) {
            setIsLoadingAction(false)
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      setIsLoadingAction(false)
      console.log('err>>response>>submit', error)
    }
  }

  const onSubmitByGoogle = () => {
    if (!loaded) {
      return
    }
    const SCOPES = [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email'
    ].join(' ')
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: process.env.NEXT_PUBLIC_CLIENT_ID,
      scope: SCOPES,
      callback: async (resp: any) => {
        const { access_token: token } = resp

        try {
          let { data: googleData } = await utils.HttpClient.get(
            'https://content-people.googleapis.com/v1/people/me?personFields=emailAddresses',
            { headers: { Authorization: `Bearer ${token}` } }
          )

          const [
            {
              metadata: {
                source: { id: channelUid }
              }
            }
          ] = googleData?.emailAddresses

          const { data: loginData } = await utils.HttpClient.post(`/api/user/externallogin`, {
            external_token: token
            // channelUid,
            // channelType: 'GOOGLE',
            // deviceId: cookiesDeviceId,
            // deviceType: 'SM-A525F',
            // deviceLocation: 'RR4Q+5W Cikini, Central Jakarta City, Jakarta'
          })

          const payload = loginData?.result
          payload.multitab = [
            {
              title: 'Home',
              active: true,
              link: '/home',
              id: 1,
              payload: {}
            }
          ]

          dispatch(CoreAuthActions.authSetLogin(payload))
        } catch (error) {
          console.log('err', error)
        }
      }
    })
    client.requestAccessToken({})
  }

  return (
    <Box className='content-right'>
      {!hidden ? (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <LoginIllustrationWrapper>
            <LoginIllustration alt='login-illustration' src={`/images/loginillustration.svg`} />
          </LoginIllustrationWrapper>
          <FooterIllustrationsV2 />
        </Box>
      ) : null}
      <RightWrapper sx={skin === 'bordered' && !hidden ? { borderLeft: `1px solid ${theme.palette.divider}` } : {}}>
        <Box
          sx={{
            p: 7,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'background.paper'
          }}
        >
          <BoxWrapper>
            <Box
              sx={{
                top: 30,
                left: 40,
                display: 'flex',
                position: 'absolute',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <svg width={47} fill='none' height={26} viewBox='0 0 268 150' xmlns='http://www.w3.org/2000/svg'>
                <rect
                  rx='25.1443'
                  width='50.2886'
                  height='143.953'
                  fill={theme.palette.primary.main}
                  transform='matrix(-0.865206 0.501417 0.498585 0.866841 195.571 0)'
                />
                <rect
                  rx='25.1443'
                  width='50.2886'
                  height='143.953'
                  fillOpacity='0.4'
                  fill='url(#paint0_linear_7821_79167)'
                  transform='matrix(-0.865206 0.501417 0.498585 0.866841 196.084 0)'
                />
                <rect
                  rx='25.1443'
                  width='50.2886'
                  height='143.953'
                  fill={theme.palette.primary.main}
                  transform='matrix(0.865206 0.501417 -0.498585 0.866841 173.147 0)'
                />
                <rect
                  rx='25.1443'
                  width='50.2886'
                  height='143.953'
                  fill={theme.palette.primary.main}
                  transform='matrix(-0.865206 0.501417 0.498585 0.866841 94.1973 0)'
                />
                <rect
                  rx='25.1443'
                  width='50.2886'
                  height='143.953'
                  fillOpacity='0.4'
                  fill='url(#paint1_linear_7821_79167)'
                  transform='matrix(-0.865206 0.501417 0.498585 0.866841 94.1973 0)'
                />
                <rect
                  rx='25.1443'
                  width='50.2886'
                  height='143.953'
                  fill={theme.palette.primary.main}
                  transform='matrix(0.865206 0.501417 -0.498585 0.866841 71.7728 0)'
                />
                <defs>
                  <linearGradient
                    y1='0'
                    x1='25.1443'
                    x2='25.1443'
                    y2='143.953'
                    id='paint0_linear_7821_79167'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop />
                    <stop offset='1' stopOpacity='0' />
                  </linearGradient>
                  <linearGradient
                    y1='0'
                    x1='25.1443'
                    x2='25.1443'
                    y2='143.953'
                    id='paint1_linear_7821_79167'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop />
                    <stop offset='1' stopOpacity='0' />
                  </linearGradient>
                </defs>
              </svg>
              <Typography
                variant='h6'
                sx={{
                  ml: 2,
                  lineHeight: 1,
                  fontWeight: 700,
                  fontSize: '1.5rem !important'
                }}
              >
                {themeConfig.templateName}
              </Typography>
            </Box>
            <Box sx={{ mb: 6 }}>
              <TypographyStyled variant='h5'>{`Welcome to ${themeConfig.templateName}! 👋🏻`}</TypographyStyled>
              <Typography variant='body2'>Please sign-in to your account and start the adventure</Typography>
            </Box>

            <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
              <FormControl fullWidth sx={{ mb: 4 }}>
                <Controller
                  name='user_name'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <>
                      <TextField
                        // sx={{ mb: 4 }}
                        id='login_username'
                        label='Username'
                        value={value}
                        onBlur={onBlur}
                        onChange={onChange}
                        error={Boolean(errors.user_name)}
                        placeholder='Please Input Your Username'
                      />
                    </>
                  )}
                />
                {errors.user_name && (
                  <FormHelperText sx={{ color: 'error.main', mb: 1 }}>{errors.user_name.message}</FormHelperText>
                )}

                {/* <Controller
                  name='user_password'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <>
                      <TextField
                        sx={{ my: 4 }}
                        type='password'
                        label='Password'
                        value={value}
                        onBlur={onBlur}
                        onChange={onChange}
                        error={Boolean(errors.user_password)}
                        placeholder='Please Input Your Password'
                      />
                    </>
                  )}
                />

                {errors.user_password && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.user_password.message}</FormHelperText>
                )} */}
              </FormControl>
              <FormControl fullWidth sx={{ mb: 4 }}>
                <Controller
                  name='user_password'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <>
                      <InputLabel htmlFor='login_password'>Password</InputLabel>
                      <OutlinedInput
                        id='login_password'
                        type={showPassword ? 'text' : 'password'}
                        value={value}
                        onBlur={onBlur}
                        onChange={onChange}
                        error={Boolean(errors.user_password)}
                        endAdornment={
                          <InputAdornment position='end'>
                            <IconButton
                              aria-label='toggle password visibility'
                              onClick={handleClickShowPassword}
                              onMouseDown={handleMouseDownPassword}
                              edge='end'
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        }
                        label='Password'
                      />
                    </>
                  )}
                />
                {errors.user_password && (
                  <FormHelperText sx={{ color: 'error.main', mb: 1 }}>{errors.user_password.message}</FormHelperText>
                )}
              </FormControl>

              <Typography variant='body2'>
                <a
                  id='login_download_guidance'
                  href='/guidance/SABRE Guidance.pdf'
                  target='_blank'
                  className='guidance_link'
                >
                  Download guidance?
                </a>
              </Typography>

              {!isLoadingAction ? (
                <Button
                  id='login_button'
                  fullWidth
                  size='large'
                  type='submit'
                  variant='contained'
                  sx={{ mb: 7, mt: 5 }}
                >
                  Login
                </Button>
              ) : (
                <LoadingButton
                  sx={{ mb: 7, mt: 5 }}
                  fullWidth
                  loading
                  loadingPosition='start'
                  startIcon={<Save />}
                  variant='contained'
                >
                  Login
                </LoadingButton>
              )}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}
              ></Box>
            </form>
            {/* <Divider>or</Divider>
            <form noValidate style={{ marginTop: '15px' }} autoComplete='off' onSubmit={handleSubmit(onSubmitByGoogle)}>
              <GoogleLoginButton id='login_button_by_google' onClick={onSubmitByGoogle} />
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}
              ></Box>
            </form> */}
          </BoxWrapper>
        </Box>
      </RightWrapper>
    </Box>
  )
}

LoginPage.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

LoginPage.guestGuard = true

export default LoginPage
