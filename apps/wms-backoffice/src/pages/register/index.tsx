// ** React Imports
import { ReactNode, useState, Fragment, MouseEvent } from 'react'

// ** Next Imports
import Link from 'next/link'

// ** MUI Components
import MuiLink from '@mui/material/Link'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Checkbox from '@mui/material/Checkbox'
import TextField from '@mui/material/TextField'
import InputLabel from '@mui/material/InputLabel'
import IconButton from '@mui/material/IconButton'
import Box, { BoxProps } from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import useMediaQuery from '@mui/material/useMediaQuery'
import OutlinedInput from '@mui/material/OutlinedInput'
import { styled, useTheme } from '@mui/material/styles'
import FormHelperText from '@mui/material/FormHelperText'
import InputAdornment from '@mui/material/InputAdornment'
import Typography, { TypographyProps } from '@mui/material/Typography'
import MuiFormControlLabel, { FormControlLabelProps } from '@mui/material/FormControlLabel'

// ** Icons Imports
import Google from 'mdi-material-ui/Google'
import Github from 'mdi-material-ui/Github'
import Twitter from 'mdi-material-ui/Twitter'
import Facebook from 'mdi-material-ui/Facebook'
import EyeOutline from 'mdi-material-ui/EyeOutline'
import EyeOffOutline from 'mdi-material-ui/EyeOffOutline'

// ** Third Party Imports
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm, Controller } from 'react-hook-form'

// ** Configs

// ** Layout Import
import BlankLayout from '@core/layouts/BlankLayout'

// ** Hooks
import { useAuth } from '@hooks/useAuth'
import { useSettings } from '@core/hooks/useSettings'

// ** Demo Imports
import FooterIllustrationsV2 from 'src/views/pages/auth/FooterIllustrationsV2'

const defaultValues = {
  email: '',
  username: '',
  password: '',
  terms: false
}
interface FormData {
  email: string
  terms: boolean
  username: string
  password: string
}

// ** Styled Components
const RegisterIllustrationWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  padding: theme.spacing(20),
  paddingRight: '0 !important',
  [theme.breakpoints.down('lg')]: {
    padding: theme.spacing(10)
  }
}))

const RegisterIllustration = styled('img')(({ theme }) => ({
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

const FormControlLabel = styled(MuiFormControlLabel)<FormControlLabelProps>(({ theme }) => ({
  marginBottom: theme.spacing(4),
  '& .MuiFormControlLabel-label': {
    fontSize: '0.875rem',
    color: theme.palette.text.secondary
  }
}))
const Register = () => {
  // ** States
  const [showPassword, setShowPassword] = useState<boolean>(false)

  // ** Hooks
  const theme = useTheme()
  const { register } = useAuth()
  const { settings } = useSettings()
  const hidden = useMediaQuery(theme.breakpoints.down('md'))

  // ** Vars
  const { skin } = settings
  const schema = yup.object().shape({
    password: yup.string().min(5).required(),
    username: yup.string().min(3).required(),
    email: yup.string().email().required(),
    terms: yup.bool().oneOf([true], 'You must accept the privacy policy & terms')
  })

  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onBlur',
    resolver: yupResolver(schema)
  })

  const onSubmit = (data: FormData) => {
    const { email, username, password } = data
    register({ email, username, password }, err => {
      if (err.email) {
        setError('email', {
          type: 'manual',
          message: err.email
        })
      }
      if (err.username) {
        setError('username', {
          type: 'manual',
          message: err.username
        })
      }
    })
  }

  const imageSource = skin === 'bordered' ? 'auth-v2-register-illustration-bordered' : 'auth-v2-register-illustration'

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
          <RegisterIllustrationWrapper>
            <RegisterIllustration
              alt='register-illustration'
              src={`/images/pages/${imageSource}-${theme.palette.mode}.png`}
            />
          </RegisterIllustrationWrapper>
          <FooterIllustrationsV2 image={`/images/pages/auth-v2-register-mask-${theme.palette.mode}.png`} />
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
              {/* <svg width={47} fill='none' height={26} viewBox='0 0 268 150' xmlns='http://www.w3.org/2000/svg'>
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
              </Typography> */}
              <svg width='156' height='48' viewBox='0 0 156 48' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M36.6509 13C33.0365 13 29.8335 14.7435 27.8255 17.4323C25.8223 14.7435 22.6144 13 19 13C12.927 13 8 17.9221 8 24C8 30.0779 12.9221 35 19 35C22.6144 35 25.8174 33.2565 27.8255 30.5677C29.8286 33.2565 33.0365 35 36.6509 35C42.7239 35 47.6509 30.0779 47.6509 24C47.6509 17.9221 42.7288 13 36.6509 13ZM24.1621 28.1434C22.8054 29.8281 20.6456 30.837 18.2703 30.5824C15.2239 30.2542 12.7654 27.8054 12.4274 24.7591C11.9817 20.7725 15.1064 17.3785 19.0049 17.3785C21.1109 17.3785 22.9915 18.3678 24.2061 19.9105C25.0387 20.9635 26.2729 21.6149 27.6149 21.6149H27.9381C29.3339 21.6149 30.6171 20.9439 31.4938 19.8566C32.8504 18.1719 35.0102 17.163 37.3856 17.4176C40.4319 17.7458 42.8904 20.1946 43.2284 23.2409C43.6741 27.2275 40.5494 30.6167 36.6509 30.6167C34.5449 30.6167 32.6643 29.6273 31.4497 28.0846C30.6171 27.0316 29.3829 26.3802 28.0409 26.3802H27.7177C26.3219 26.3802 25.0387 27.0512 24.1621 28.1385V28.1434Z'
                  fill='url(#paint0_linear_12678_213008)'
                />
                <path
                  d='M72.098 21.5469H68.9872C68.9304 21.1444 68.8144 20.7869 68.6392 20.4744C68.464 20.1572 68.2391 19.8873 67.9645 19.6648C67.6899 19.4422 67.3726 19.2718 67.0128 19.1534C66.6577 19.035 66.2718 18.9759 65.8551 18.9759C65.1023 18.9759 64.4465 19.1629 63.8878 19.5369C63.3291 19.9062 62.8958 20.446 62.5881 21.1562C62.2803 21.8617 62.1264 22.7187 62.1264 23.7273C62.1264 24.7642 62.2803 25.6354 62.5881 26.3409C62.9006 27.0464 63.3362 27.5791 63.8949 27.9389C64.4536 28.2988 65.0999 28.4787 65.8338 28.4787C66.2457 28.4787 66.6269 28.4242 66.9773 28.3153C67.3324 28.2064 67.6473 28.0478 67.9219 27.8395C68.1965 27.6264 68.4238 27.3684 68.6037 27.0653C68.7884 26.7623 68.9162 26.4167 68.9872 26.0284L72.098 26.0426C72.0175 26.7102 71.8163 27.3542 71.4943 27.9744C71.1771 28.59 70.7486 29.1416 70.2088 29.6293C69.6738 30.1122 69.0346 30.4957 68.2912 30.7798C67.5526 31.0592 66.7169 31.1989 65.7841 31.1989C64.4867 31.1989 63.3267 30.9053 62.304 30.3182C61.286 29.7311 60.4811 28.8812 59.8892 27.7685C59.3021 26.6558 59.0085 25.3087 59.0085 23.7273C59.0085 22.1411 59.3068 20.7917 59.9034 19.679C60.5 18.5663 61.3097 17.7187 62.3324 17.1364C63.3551 16.5492 64.5057 16.2557 65.7841 16.2557C66.6269 16.2557 67.4081 16.3741 68.1278 16.6108C68.8523 16.8475 69.4938 17.1932 70.0526 17.6477C70.6113 18.0975 71.0658 18.6491 71.4162 19.3026C71.7713 19.956 71.9986 20.7041 72.098 21.5469ZM74.4533 31V16.4545H80.1919C81.2904 16.4545 82.2279 16.651 83.0044 17.044C83.7857 17.4323 84.3799 17.9839 84.7871 18.6989C85.199 19.4091 85.405 20.2448 85.405 21.206C85.405 22.1719 85.1966 23.0028 84.78 23.6989C84.3633 24.3902 83.7596 24.9205 82.9689 25.2898C82.1829 25.6591 81.2312 25.8438 80.1138 25.8438H76.2714V23.3722H79.6166C80.2037 23.3722 80.6914 23.2917 81.0797 23.1307C81.4679 22.9697 81.7568 22.7282 81.9462 22.4062C82.1403 22.0843 82.2374 21.6842 82.2374 21.206C82.2374 20.723 82.1403 20.3158 81.9462 19.9844C81.7568 19.6529 81.4656 19.402 81.0726 19.2315C80.6843 19.0563 80.1943 18.9688 79.6024 18.9688H77.5286V31H74.4533ZM82.3084 24.3807L85.9234 31H82.5286L78.9916 24.3807H82.3084ZM87.7283 16.4545H91.5209L95.5266 26.2273H95.697L99.7027 16.4545H103.495V31H100.512V21.5327H100.392L96.6274 30.929H94.5962L90.832 21.4972H90.7112V31H87.7283V16.4545ZM116.249 31.1989C115.189 31.1989 114.244 31.0166 113.415 30.652C112.591 30.2827 111.94 29.776 111.462 29.1321C110.989 28.4834 110.745 27.7353 110.731 26.8878H113.827C113.846 27.2429 113.962 27.5554 114.175 27.8253C114.393 28.0904 114.682 28.2964 115.042 28.4432C115.402 28.59 115.806 28.6634 116.256 28.6634C116.725 28.6634 117.139 28.5805 117.499 28.4148C117.859 28.2491 118.141 28.0194 118.344 27.7259C118.548 27.4323 118.65 27.0937 118.65 26.7102C118.65 26.322 118.541 25.9787 118.323 25.6804C118.11 25.3774 117.802 25.1406 117.4 24.9702C117.002 24.7997 116.529 24.7145 115.979 24.7145H114.623V22.456H115.979C116.443 22.456 116.853 22.3755 117.208 22.2145C117.568 22.0535 117.847 21.831 118.046 21.5469C118.245 21.258 118.344 20.9219 118.344 20.5384C118.344 20.1738 118.257 19.8542 118.082 19.5795C117.911 19.3002 117.67 19.0824 117.357 18.9261C117.049 18.7699 116.689 18.6918 116.278 18.6918C115.861 18.6918 115.48 18.7675 115.134 18.919C114.788 19.0658 114.511 19.2765 114.303 19.5511C114.095 19.8258 113.984 20.1477 113.969 20.517H111.022C111.036 19.679 111.275 18.9403 111.739 18.3011C112.203 17.6619 112.828 17.1624 113.614 16.8026C114.405 16.438 115.297 16.2557 116.292 16.2557C117.296 16.2557 118.174 16.438 118.927 16.8026C119.68 17.1671 120.264 17.6596 120.681 18.2798C121.102 18.8954 121.311 19.5866 121.306 20.3537C121.311 21.1681 121.057 21.8475 120.546 22.392C120.039 22.9366 119.379 23.2822 118.564 23.429V23.5426C119.635 23.6799 120.449 24.0516 121.008 24.6577C121.571 25.259 121.85 26.0118 121.846 26.9162C121.85 27.7448 121.611 28.4811 121.128 29.125C120.65 29.7689 119.99 30.2756 119.147 30.6449C118.304 31.0142 117.338 31.1989 116.249 31.1989ZM129.789 31.1989C129.041 31.1941 128.319 31.0687 127.623 30.8224C126.931 30.5762 126.311 30.1761 125.762 29.6222C125.212 29.0682 124.777 28.3343 124.455 27.4205C124.138 26.5066 123.979 25.3845 123.979 24.054C123.984 22.8324 124.123 21.741 124.398 20.7798C124.677 19.8139 125.075 18.9948 125.591 18.3224C126.112 17.6501 126.735 17.1387 127.459 16.7884C128.184 16.4332 128.996 16.2557 129.895 16.2557C130.866 16.2557 131.723 16.4451 132.466 16.8239C133.21 17.1979 133.806 17.7069 134.256 18.3509C134.711 18.9948 134.985 19.7169 135.08 20.517H132.047C131.929 20.0104 131.68 19.6127 131.301 19.3239C130.923 19.035 130.454 18.8906 129.895 18.8906C128.948 18.8906 128.229 19.3026 127.736 20.1264C127.248 20.9503 127 22.0701 126.99 23.4858H127.09C127.308 23.0549 127.601 22.688 127.971 22.3849C128.345 22.0772 128.768 21.8428 129.242 21.6818C129.72 21.5161 130.224 21.4332 130.755 21.4332C131.616 21.4332 132.383 21.6368 133.056 22.044C133.728 22.4465 134.258 23.0005 134.647 23.706C135.035 24.4115 135.229 25.2187 135.229 26.1278C135.229 27.1127 134.999 27.9886 134.54 28.7557C134.086 29.5227 133.449 30.1241 132.63 30.5597C131.815 30.9905 130.868 31.2036 129.789 31.1989ZM129.775 28.7841C130.248 28.7841 130.672 28.6705 131.046 28.4432C131.42 28.2159 131.713 27.9081 131.926 27.5199C132.14 27.1316 132.246 26.696 132.246 26.2131C132.246 25.7301 132.14 25.2969 131.926 24.9134C131.718 24.5298 131.429 24.2244 131.06 23.9972C130.691 23.7699 130.269 23.6562 129.796 23.6562C129.441 23.6562 129.112 23.7225 128.809 23.8551C128.51 23.9877 128.248 24.1723 128.02 24.4091C127.798 24.6458 127.623 24.9205 127.495 25.233C127.367 25.5407 127.303 25.8698 127.303 26.2202C127.303 26.6889 127.409 27.1174 127.623 27.5057C127.84 27.8939 128.134 28.2041 128.503 28.4361C128.877 28.6681 129.301 28.7841 129.775 28.7841ZM143.263 31.3196C142.041 31.3149 140.99 31.0142 140.109 30.4176C139.233 29.821 138.559 28.9569 138.085 27.8253C137.616 26.6937 137.384 25.3324 137.389 23.7415C137.389 22.1553 137.623 20.8035 138.092 19.6861C138.566 18.5687 139.24 17.7187 140.116 17.1364C140.997 16.5492 142.046 16.2557 143.263 16.2557C144.479 16.2557 145.526 16.5492 146.402 17.1364C147.282 17.7235 147.96 18.5758 148.433 19.6932C148.907 20.8059 149.141 22.1553 149.136 23.7415C149.136 25.3371 148.899 26.7008 148.426 27.8324C147.957 28.964 147.285 29.8281 146.409 30.4247C145.533 31.0213 144.484 31.3196 143.263 31.3196ZM143.263 28.7699C144.096 28.7699 144.761 28.3509 145.258 27.5128C145.755 26.6747 146.002 25.4176 145.997 23.7415C145.997 22.6383 145.883 21.7197 145.656 20.9858C145.434 20.2519 145.116 19.7003 144.704 19.331C144.297 18.9616 143.817 18.777 143.263 18.777C142.434 18.777 141.771 19.1913 141.274 20.0199C140.777 20.8485 140.526 22.089 140.521 23.7415C140.521 24.8589 140.632 25.7917 140.855 26.5398C141.082 27.2831 141.402 27.8419 141.814 28.2159C142.226 28.5852 142.709 28.7699 143.263 28.7699Z'
                  fill='#4C4E64'
                  fill-opacity='0.87'
                />
                <defs>
                  <linearGradient
                    id='paint0_linear_12678_213008'
                    x1='20.1215'
                    y1='37.3459'
                    x2='35.5343'
                    y2='10.6492'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop stop-color='#FF0A44' />
                    <stop offset='1' stop-color='#FFF58F' />
                  </linearGradient>
                </defs>
              </svg>
            </Box>
            <Box sx={{ mb: 6 }}>
              <TypographyStyled variant='h5'>Adventure starts here 🚀</TypographyStyled>
              <Typography variant='body2'>Make your app management easy and fun!</Typography>
            </Box>
            <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
              <FormControl fullWidth sx={{ mb: 4 }}>
                <Controller
                  name='username'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      autoFocus
                      value={value}
                      onBlur={onBlur}
                      label='Username'
                      onChange={onChange}
                      placeholder='johndoe'
                      error={Boolean(errors.username)}
                    />
                  )}
                />
                {errors.username && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.username.message}</FormHelperText>
                )}
              </FormControl>
              <FormControl fullWidth sx={{ mb: 4 }}>
                <Controller
                  name='email'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      value={value}
                      label='Email'
                      onBlur={onBlur}
                      onChange={onChange}
                      error={Boolean(errors.email)}
                      placeholder='user@email.com'
                    />
                  )}
                />
                {errors.email && <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>}
              </FormControl>
              <FormControl fullWidth>
                <InputLabel htmlFor='auth-login-v2-password' error={Boolean(errors.password)}>
                  Password
                </InputLabel>
                <Controller
                  name='password'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <OutlinedInput
                      value={value}
                      label='Password'
                      onBlur={onBlur}
                      onChange={onChange}
                      id='auth-login-v2-password'
                      error={Boolean(errors.password)}
                      type={showPassword ? 'text' : 'password'}
                      endAdornment={
                        <InputAdornment position='end'>
                          <IconButton
                            edge='end'
                            onMouseDown={e => e.preventDefault()}
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOutline /> : <EyeOffOutline />}
                          </IconButton>
                        </InputAdornment>
                      }
                    />
                  )}
                />
                {errors.password && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.password.message}</FormHelperText>
                )}
              </FormControl>

              <FormControl sx={{ my: 0 }} error={Boolean(errors.terms)}>
                <Controller
                  name='terms'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => {
                    return (
                      <FormControlLabel
                        sx={{
                          ...(errors.terms ? { color: 'error.main' } : null),
                          '& .MuiFormControlLabel-label': {
                            fontSize: '0.875rem'
                          }
                        }}
                        control={
                          <Checkbox
                            checked={value}
                            onChange={onChange}
                            sx={errors.terms ? { color: 'error.main' } : null}
                          />
                        }
                        label={
                          <Fragment>
                            <Typography
                              variant='body2'
                              component='span'
                              sx={{ color: errors.terms ? 'error.main' : '' }}
                            >
                              I agree to{' '}
                            </Typography>
                            <Link href='/' passHref>
                              <Typography
                                variant='body2'
                                component={MuiLink}
                                sx={{ color: 'primary.main' }}
                                onClick={(e: MouseEvent<HTMLElement>) => e.preventDefault()}
                              >
                                privacy policy & terms
                              </Typography>
                            </Link>
                          </Fragment>
                        }
                      />
                    )
                  }}
                />
                {errors.terms && (
                  <FormHelperText sx={{ mt: 0, color: 'error.main' }}>{errors.terms.message}</FormHelperText>
                )}
              </FormControl>
              <Button fullWidth size='large' type='submit' variant='contained' sx={{ mb: 7 }}>
                Sign up
              </Button>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}
              >
                <Typography sx={{ mr: 2, color: 'text.secondary' }}>Already have an account?</Typography>
                <Typography>
                  <Link passHref href='/login'>
                    <Typography component={MuiLink} sx={{ color: 'primary.main' }}>
                      Sign in instead
                    </Typography>
                  </Link>
                </Typography>
              </Box>
              <Divider sx={{ mt: 5, mb: 7.5, '& .MuiDivider-wrapper': { px: 4 } }}>or</Divider>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Link href='/' passHref>
                  <IconButton component='a' onClick={(e: MouseEvent<HTMLElement>) => e.preventDefault()}>
                    <Facebook sx={{ color: '#497ce2' }} />
                  </IconButton>
                </Link>
                <Link href='/' passHref>
                  <IconButton component='a' onClick={(e: MouseEvent<HTMLElement>) => e.preventDefault()}>
                    <Twitter sx={{ color: '#1da1f2' }} />
                  </IconButton>
                </Link>
                <Link href='/' passHref>
                  <IconButton component='a' onClick={(e: MouseEvent<HTMLElement>) => e.preventDefault()}>
                    <Github
                      sx={{
                        color: theme => (theme.palette.mode === 'light' ? '#272727' : theme.palette.grey[300])
                      }}
                    />
                  </IconButton>
                </Link>
                <Link href='/' passHref>
                  <IconButton component='a' onClick={(e: MouseEvent<HTMLElement>) => e.preventDefault()}>
                    <Google sx={{ color: '#db4437' }} />
                  </IconButton>
                </Link>
              </Box>
            </form>
          </BoxWrapper>
        </Box>
      </RightWrapper>
    </Box>
  )
}

Register.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

Register.guestGuard = true

export default Register
