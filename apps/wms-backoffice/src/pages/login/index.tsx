// ** React Imports
import { ReactNode, useEffect, useState } from 'react'

// ** Next Imports

import { GoogleLoginButton } from 'react-social-login-buttons'
import * as utils from '@backoffice/utils'
// ** MUI Components
import Box, { BoxProps } from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { styled, useTheme } from '@mui/material/styles'
import Typography, { TypographyProps } from '@mui/material/Typography'
// ** Icons Imports

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { CoreAuthActions } from '@backoffice/auth'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch } from '@hooks/useStore'

// ** Hooks
import { useSettings } from '@core/hooks/useSettings'

// ** Configs
import themeConfig from '@configs/themeConfig'

// ** Layout Import
import BlankLayout from '@core/layouts/BlankLayout'

// ** Demo Imports
import FooterIllustrationsV2 from 'src/views/pages/auth/FooterIllustrationsV2'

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

const LoginPage = () => {
  // ** Hooks

  const dispatch = useAppDispatch()
  const theme = useTheme()
  const { settings, saveSettings } = useSettings()
  const hidden = useMediaQuery(theme.breakpoints.down('md'))
  const [loaded, setLoaded] = useState(false)
  const cookiesDeviceId = utils.Cookies.getCookie('deviceIDBO')

  // ** Vars
  const { skin } = settings

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.addEventListener('load', () => setLoaded(true))
    document.body.appendChild(script)
  }, [])

  const { handleSubmit } = useForm({
    defaultValues: {
      token: ''
    },
    mode: 'onBlur'
  })

  const onSubmit = () => {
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

          const { data: loginData } = await utils.HttpClient.post(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/socialSignIn`,
            {
              channelToken: token,
              channelUid,
              channelType: 'GOOGLE',
              deviceId: cookiesDeviceId,
              deviceType: 'SM-A525F',
              deviceLocation: 'RR4Q+5W Cikini, Central Jakarta City, Jakarta'
            }
          )

          dispatch(CoreAuthActions.authSetToken(loginData))
          dispatch(CoreMultiEcosystemActions.setSiteList(loginData?.data?.userData?.sitesObjects ?? []))
          dispatch(CoreMultiEcosystemActions.setSelectedSite(loginData?.data?.userData?.sitesObjects?.[0] ?? null))
          dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
          saveSettings({ ...settings, contentWidth: 'full' })
        } catch (error) {
          console.log('err', error)
        }
      }
    })
    client.requestAccessToken({})
  }

  const imageSource = skin === 'bordered' ? 'auth-v2-login-illustration-bordered' : 'auth-v2-login-illustration'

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
            <LoginIllustration
              alt='login-illustration'
              src={`/images/pages/${imageSource}-${theme.palette.mode}.png`}
            />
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
              <svg width='147' height='32' viewBox='0 0 147 32' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M9.05435 7.41485C10.4806 6.59219 12.2377 6.59219 13.664 7.41485L20.4135 11.3081C21.8397 12.1307 22.7183 13.6511 22.7183 15.2964V23.0829C22.7183 24.7282 21.8397 26.2486 20.4135 27.0712L13.664 30.9645C12.2377 31.7871 10.4806 31.7871 9.05435 30.9645L2.3048 27.0712C0.878586 26.2486 0 24.7282 0 23.0829V15.2964C0 13.6511 0.878586 12.1307 2.3048 11.3081L9.05435 7.41485Z'
                  fill='#D9D9D9'
                />
                <path
                  d='M9.05435 7.41485C10.4806 6.59219 12.2377 6.59219 13.664 7.41485L20.4135 11.3081C21.8397 12.1307 22.7183 13.6511 22.7183 15.2964V23.0829C22.7183 24.7282 21.8397 26.2486 20.4135 27.0712L13.664 30.9645C12.2377 31.7871 10.4806 31.7871 9.05435 30.9645L2.3048 27.0712C0.878586 26.2486 0 24.7282 0 23.0829V15.2964C0 13.6511 0.878586 12.1307 2.3048 11.3081L9.05435 7.41485Z'
                  fill='url(#paint0_linear_13345_156488)'
                />
                <path
                  fill-rule='evenodd'
                  clip-rule='evenodd'
                  d='M27.808 8.29217L19.8664 3.70712C19.1037 3.26673 18.1639 3.26673 17.4011 3.70712L9.45958 8.29218C8.69681 8.73256 8.22693 9.54643 8.22693 10.4272V19.5973C8.22693 20.4781 8.69681 21.2919 9.45958 21.7323L17.4011 26.3174C18.1639 26.7578 19.1037 26.7578 19.8664 26.3174L27.808 21.7323C28.5708 21.2919 29.0407 20.4781 29.0407 19.5973V10.4272C29.0407 9.54643 28.5708 8.73256 27.808 8.29217ZM21.3456 1.14509C19.6675 0.176245 17.6 0.176245 15.9219 1.14509L7.9804 5.73015C6.3023 6.699 5.26855 8.4895 5.26855 10.4272V19.5973C5.26855 21.535 6.3023 23.3255 7.9804 24.2944L15.9219 28.8794C17.6 29.8483 19.6675 29.8483 21.3456 28.8794L29.2872 24.2944C30.9653 23.3255 31.999 21.535 31.999 19.5973V10.4272C31.999 8.4895 30.9653 6.699 29.2872 5.73015L21.3456 1.14509Z'
                  fill='url(#paint1_linear_13345_156488)'
                />
                <path
                  d='M47.7256 22.8671C46.9058 22.8671 46.135 22.7569 45.4131 22.5367C44.7035 22.3165 44.055 22.0045 43.4677 21.6007C42.8804 21.1847 42.3727 20.6953 41.9444 20.1325C41.5284 19.5574 41.2042 18.9273 40.9717 18.2421C40.7515 17.5447 40.6414 16.8045 40.6414 16.0214C40.6414 15.2261 40.7515 14.4798 40.9717 13.7824C41.2042 13.0849 41.5284 12.4487 41.9444 11.8736C42.3727 11.2986 42.8804 10.8092 43.4677 10.4054C44.055 9.98941 44.7035 9.67129 45.4131 9.45106C46.135 9.21859 46.9058 9.10235 47.7256 9.10235C48.6677 9.10235 49.5364 9.25529 50.3317 9.56118C51.1393 9.85482 51.8489 10.2831 52.4607 10.8459C53.0724 11.3965 53.5496 12.0694 53.8922 12.8647L50.2767 13.8558C49.6894 12.8769 48.8329 12.3875 47.7073 12.3875C47.071 12.3875 46.5021 12.5405 46.0004 12.8464C45.511 13.1522 45.1256 13.5744 44.8442 14.1127C44.575 14.6388 44.4404 15.2506 44.4404 15.948C44.4404 16.4741 44.52 16.9635 44.679 17.4162C44.8503 17.8567 45.0889 18.2421 45.3948 18.5725C45.7007 18.8906 46.0616 19.1414 46.4776 19.3249C46.8936 19.4962 47.3463 19.5819 47.8357 19.5819C48.2884 19.5819 48.6983 19.5085 49.0654 19.3616C49.4324 19.2148 49.7444 19.0129 50.0014 18.756C50.2706 18.4991 50.4602 18.1993 50.5703 17.8567H47.9642V14.9569H54.4061V16.5536C54.4061 17.4713 54.2409 18.3155 53.9106 19.0864C53.5802 19.8572 53.1153 20.524 52.5157 21.0868C51.9162 21.6496 51.2066 22.0901 50.3868 22.4082C49.5793 22.7141 48.6922 22.8671 47.7256 22.8671ZM55.974 22.5V9.46941H60.654C61.7796 9.46941 62.7523 9.64682 63.5721 10.0016C64.3918 10.3442 65.0158 10.8398 65.4441 11.4882C65.8846 12.1245 66.1048 12.8892 66.1048 13.7824C66.1048 14.2595 66.0191 14.7245 65.8478 15.1772C65.6766 15.6176 65.438 16.0275 65.1321 16.4068C64.8262 16.7861 64.4653 17.1042 64.0493 17.3612L66.894 22.5H63.0398L61.021 18.3339C60.8497 18.3461 60.6784 18.3522 60.5071 18.3522C60.189 18.3522 59.8403 18.3216 59.461 18.2605V22.5H55.974ZM59.461 12.3875V15.3607C59.6813 15.4096 59.8893 15.4464 60.085 15.4708C60.293 15.4831 60.5255 15.4892 60.7824 15.4892C61.3208 15.4892 61.749 15.3485 62.0671 15.0671C62.3853 14.7856 62.5443 14.3941 62.5443 13.8925C62.5443 13.4153 62.373 13.0482 62.0304 12.7913C61.7001 12.5221 61.2351 12.3875 60.6356 12.3875H59.461ZM68.0002 22.5V9.46941H71.6707V22.5H68.0002ZM73.6817 22.5V9.46941H78.325C79.4629 9.46941 80.4294 9.65294 81.2247 10.02C82.0323 10.3748 82.6502 10.8948 83.0784 11.58C83.5066 12.2529 83.7207 13.0666 83.7207 14.0209C83.7207 14.7061 83.5923 15.3301 83.3353 15.8929C83.0906 16.4435 82.7358 16.9207 82.2709 17.3245C81.8059 17.7282 81.2492 18.0402 80.6007 18.2605C79.9523 18.4807 79.2365 18.5908 78.4534 18.5908C78.0497 18.5908 77.6214 18.5541 77.1687 18.4807V22.5H73.6817ZM77.1687 12.3875V15.5626C77.6092 15.636 78.0007 15.6727 78.3433 15.6727C78.9184 15.6727 79.365 15.532 79.6831 15.2506C80.0012 14.9569 80.1603 14.5532 80.1603 14.0393C80.1603 13.5132 80.0012 13.1094 79.6831 12.828C79.365 12.5344 78.9062 12.3875 78.3066 12.3875H77.1687Z'
                  fill='#33305E'
                />
                <path
                  d='M92.0807 22.7753C91.2119 22.7753 90.4228 22.6285 89.7131 22.3348C89.0035 22.0412 88.4162 21.6252 87.9512 21.0868C87.4863 20.5362 87.1621 19.8878 86.9785 19.1414L90.3555 18.5174C90.4778 18.9089 90.6981 19.2332 91.0162 19.4901C91.3343 19.7348 91.7075 19.8572 92.1357 19.8572C92.5639 19.8572 92.9127 19.7593 93.1818 19.5635C93.451 19.3678 93.5856 19.1108 93.5856 18.7927C93.5856 18.548 93.5183 18.3461 93.3837 18.1871C93.2614 18.028 93.0534 17.8934 92.7597 17.7833C92.4661 17.6732 92.0684 17.5692 91.5668 17.4713L91.1814 17.3979C90.3738 17.2511 89.6825 16.9941 89.1075 16.6271C88.5324 16.2478 88.0858 15.7889 87.7677 15.2506C87.4618 14.7122 87.3089 14.1066 87.3089 13.4336C87.3089 12.8219 87.4312 12.2591 87.6759 11.7452C87.9207 11.2313 88.2632 10.7847 88.7037 10.4054C89.1564 10.0261 89.6825 9.73247 90.2821 9.52447C90.8816 9.30423 91.5301 9.19412 92.2275 9.19412C93.0472 9.19412 93.7814 9.34094 94.4298 9.63459C95.0905 9.916 95.635 10.3198 96.0632 10.8459C96.5037 11.372 96.8035 11.996 96.9625 12.7179L93.659 13.3602C93.5611 12.9932 93.3776 12.6934 93.1084 12.4609C92.8515 12.2285 92.5334 12.1122 92.1541 12.1122C91.7748 12.1122 91.4628 12.2101 91.2181 12.4059C90.9856 12.6016 90.8694 12.8464 90.8694 13.14C90.8694 13.3602 90.9305 13.5499 91.0529 13.7089C91.1752 13.8558 91.371 13.9842 91.6402 14.0944C91.9216 14.1922 92.3009 14.284 92.7781 14.3696L93.1451 14.4431C94.4298 14.7 95.4209 15.1772 96.1183 15.8746C96.8157 16.572 97.1644 17.4285 97.1644 18.444C97.1644 19.068 97.0359 19.6492 96.779 20.1875C96.5343 20.7136 96.1856 21.1725 95.7329 21.564C95.2802 21.9433 94.7418 22.2431 94.1178 22.4633C93.4938 22.6713 92.8148 22.7753 92.0807 22.7753ZM105.157 22.8671C104.386 22.8671 103.658 22.7569 102.973 22.5367C102.288 22.3165 101.67 22.0045 101.119 21.6007C100.569 21.1969 100.092 20.7198 99.6878 20.1692C99.284 19.6064 98.972 18.9824 98.7518 18.2972C98.5438 17.5998 98.4398 16.8595 98.4398 16.0765C98.4398 15.2934 98.5499 14.5532 98.7702 13.8558C98.9904 13.1461 99.3024 12.5038 99.7062 11.9287C100.11 11.3414 100.593 10.8398 101.156 10.4238C101.719 9.99553 102.337 9.67129 103.01 9.45106C103.695 9.21859 104.417 9.10235 105.175 9.10235C105.909 9.10235 106.601 9.20635 107.249 9.41435C107.91 9.62235 108.503 9.92212 109.029 10.3136C109.556 10.6929 110.002 11.1518 110.369 11.6901C110.736 12.2285 111.005 12.828 111.177 13.4887L107.561 14.2412C107.329 13.6784 106.998 13.244 106.57 12.9381C106.142 12.6322 105.653 12.4793 105.102 12.4793C104.686 12.4793 104.301 12.5711 103.946 12.7546C103.603 12.9259 103.303 13.1706 103.046 13.4887C102.789 13.8068 102.588 14.18 102.441 14.6082C102.306 15.0365 102.239 15.5075 102.239 16.0214C102.239 16.6944 102.361 17.2939 102.606 17.82C102.851 18.3461 103.193 18.756 103.634 19.0496C104.074 19.3433 104.576 19.4901 105.139 19.4901C106.313 19.4901 107.164 18.9028 107.69 17.7282L111.305 18.4807C111.134 19.1536 110.859 19.7593 110.479 20.2976C110.112 20.836 109.66 21.3009 109.121 21.6925C108.583 22.0718 107.977 22.3593 107.304 22.5551C106.644 22.7631 105.928 22.8671 105.157 22.8671ZM111.298 22.5L116.418 9.46941H120.327L125.466 22.5H121.63L120.823 20.2242H115.794L115.005 22.5H111.298ZM116.803 17.3428H119.813L118.308 13.0666L116.803 17.3428ZM126.659 22.5V9.46941H130.329V19.2699H135.266V22.5H126.659ZM136.911 22.5V9.46941H145.592V12.4793H140.398V14.3696H144.949V17.3612H140.398V19.5085H145.794V22.5H136.911Z'
                  fill='#D9D9D9'
                />
                <path
                  d='M92.0807 22.7753C91.2119 22.7753 90.4228 22.6285 89.7131 22.3348C89.0035 22.0412 88.4162 21.6252 87.9512 21.0868C87.4863 20.5362 87.1621 19.8878 86.9785 19.1414L90.3555 18.5174C90.4778 18.9089 90.6981 19.2332 91.0162 19.4901C91.3343 19.7348 91.7075 19.8572 92.1357 19.8572C92.5639 19.8572 92.9127 19.7593 93.1818 19.5635C93.451 19.3678 93.5856 19.1108 93.5856 18.7927C93.5856 18.548 93.5183 18.3461 93.3837 18.1871C93.2614 18.028 93.0534 17.8934 92.7597 17.7833C92.4661 17.6732 92.0684 17.5692 91.5668 17.4713L91.1814 17.3979C90.3738 17.2511 89.6825 16.9941 89.1075 16.6271C88.5324 16.2478 88.0858 15.7889 87.7677 15.2506C87.4618 14.7122 87.3089 14.1066 87.3089 13.4336C87.3089 12.8219 87.4312 12.2591 87.6759 11.7452C87.9207 11.2313 88.2632 10.7847 88.7037 10.4054C89.1564 10.0261 89.6825 9.73247 90.2821 9.52447C90.8816 9.30423 91.5301 9.19412 92.2275 9.19412C93.0472 9.19412 93.7814 9.34094 94.4298 9.63459C95.0905 9.916 95.635 10.3198 96.0632 10.8459C96.5037 11.372 96.8035 11.996 96.9625 12.7179L93.659 13.3602C93.5611 12.9932 93.3776 12.6934 93.1084 12.4609C92.8515 12.2285 92.5334 12.1122 92.1541 12.1122C91.7748 12.1122 91.4628 12.2101 91.2181 12.4059C90.9856 12.6016 90.8694 12.8464 90.8694 13.14C90.8694 13.3602 90.9305 13.5499 91.0529 13.7089C91.1752 13.8558 91.371 13.9842 91.6402 14.0944C91.9216 14.1922 92.3009 14.284 92.7781 14.3696L93.1451 14.4431C94.4298 14.7 95.4209 15.1772 96.1183 15.8746C96.8157 16.572 97.1644 17.4285 97.1644 18.444C97.1644 19.068 97.0359 19.6492 96.779 20.1875C96.5343 20.7136 96.1856 21.1725 95.7329 21.564C95.2802 21.9433 94.7418 22.2431 94.1178 22.4633C93.4938 22.6713 92.8148 22.7753 92.0807 22.7753ZM105.157 22.8671C104.386 22.8671 103.658 22.7569 102.973 22.5367C102.288 22.3165 101.67 22.0045 101.119 21.6007C100.569 21.1969 100.092 20.7198 99.6878 20.1692C99.284 19.6064 98.972 18.9824 98.7518 18.2972C98.5438 17.5998 98.4398 16.8595 98.4398 16.0765C98.4398 15.2934 98.5499 14.5532 98.7702 13.8558C98.9904 13.1461 99.3024 12.5038 99.7062 11.9287C100.11 11.3414 100.593 10.8398 101.156 10.4238C101.719 9.99553 102.337 9.67129 103.01 9.45106C103.695 9.21859 104.417 9.10235 105.175 9.10235C105.909 9.10235 106.601 9.20635 107.249 9.41435C107.91 9.62235 108.503 9.92212 109.029 10.3136C109.556 10.6929 110.002 11.1518 110.369 11.6901C110.736 12.2285 111.005 12.828 111.177 13.4887L107.561 14.2412C107.329 13.6784 106.998 13.244 106.57 12.9381C106.142 12.6322 105.653 12.4793 105.102 12.4793C104.686 12.4793 104.301 12.5711 103.946 12.7546C103.603 12.9259 103.303 13.1706 103.046 13.4887C102.789 13.8068 102.588 14.18 102.441 14.6082C102.306 15.0365 102.239 15.5075 102.239 16.0214C102.239 16.6944 102.361 17.2939 102.606 17.82C102.851 18.3461 103.193 18.756 103.634 19.0496C104.074 19.3433 104.576 19.4901 105.139 19.4901C106.313 19.4901 107.164 18.9028 107.69 17.7282L111.305 18.4807C111.134 19.1536 110.859 19.7593 110.479 20.2976C110.112 20.836 109.66 21.3009 109.121 21.6925C108.583 22.0718 107.977 22.3593 107.304 22.5551C106.644 22.7631 105.928 22.8671 105.157 22.8671ZM111.298 22.5L116.418 9.46941H120.327L125.466 22.5H121.63L120.823 20.2242H115.794L115.005 22.5H111.298ZM116.803 17.3428H119.813L118.308 13.0666L116.803 17.3428ZM126.659 22.5V9.46941H130.329V19.2699H135.266V22.5H126.659ZM136.911 22.5V9.46941H145.592V12.4793H140.398V14.3696H144.949V17.3612H140.398V19.5085H145.794V22.5H136.911Z'
                  fill='url(#paint2_linear_13345_156488)'
                />
                <defs>
                  <linearGradient
                    id='paint0_linear_13345_156488'
                    x1='31.4922'
                    y1='-6.41309'
                    x2='-9.3272'
                    y2='42.2572'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop stop-color='#FF87A4' />
                    <stop offset='0.621647' stop-color='#D01360' />
                  </linearGradient>
                  <linearGradient
                    id='paint1_linear_13345_156488'
                    x1='23.6635'
                    y1='9.65593'
                    x2='2.28503'
                    y2='28.8129'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop stop-color='#FF94AE' />
                    <stop offset='1' stop-color='#EC126B' />
                  </linearGradient>
                  <linearGradient
                    id='paint2_linear_13345_156488'
                    x1='146.676'
                    y1='9.5'
                    x2='141.084'
                    y2='31.4936'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop stop-color='#FF87A4' />
                    <stop offset='1' stop-color='#EC126B' />
                  </linearGradient>
                </defs>
              </svg>

              {/* <Typography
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
            </Box>
            <Box sx={{ mb: 6 }}>
              <TypographyStyled variant='h5'>{`Welcome to ${themeConfig.templateName}! 👋🏻`}</TypographyStyled>
              <Typography variant='body2'>Please sign-in to your account and start the adventure</Typography>
            </Box>

            <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
              <GoogleLoginButton onClick={onSubmit} />
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}
              ></Box>
            </form>
          </BoxWrapper>
        </Box>
      </RightWrapper>
    </Box>
  )
}

LoginPage.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

LoginPage.guestGuard = true

export default LoginPage
