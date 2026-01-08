import React, { useCallback, useEffect, useMemo, useState } from 'react'
import * as MUI from '@mui/material'
import * as COMPONENT from '@/components/index'
import { useForm } from 'react-hook-form'
import { IPropsAlert, IPropsOTP } from './types'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import * as CoreHookMenu from '@/hooks'
import * as CoreUtilsCookies from '@/utils/cookie'
import { uuidv4 } from '@/utils/commons'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { useRouter, useSearchParams } from 'next/navigation'

const theme = createTheme({
  palette: {
    primary: {
      main: '#ffffff'
    },
    success: {
      main: '#21c291'
    }
  },
  components: {
    MuiRadio: {
      styleOverrides: {
        root: {
          color: '#ffffff',
          '&.Mui-checked': {
            color: '#21c291'
          }
        }
      }
    }
  }
})

export default function Verification() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const phoneNumber = CoreUtilsCookies.getCookie('register_wifi_phoneNumber')
  const MutationSendOTP = CoreHookMenu.usePostSendOTP()
  const generateID = uuidv4()
  const { executeRecaptcha } = useGoogleReCaptcha()
  const [ipAddress, setIpAddress] = useState<string | null>('')
  const [ipFrom, setIpFrom] = useState<string | null>('')
  const cookiesDeviceId = CoreUtilsCookies.getCookie('devices_id_wifi')
  const [stateAlert, setStateAlert] = useState<IPropsAlert>({
    isOpen: false,
    message: '',
    status: 'error'
  })
  const { status, isOpen, message } = stateAlert

  useEffect(() => {
    if (!cookiesDeviceId) {
      CoreUtilsCookies.setCookie('devices_id_wifi', generateID.toString())
    }
  }, [cookiesDeviceId, generateID])

  useEffect(() => {
    setIpAddress(searchParams?.get('ip'))
    setIpFrom(searchParams?.get('ipFrom'))
  }, [searchParams])

  const {
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsOTP>({})

  const onSubmitFormData = useCallback(
    (val: IPropsOTP) => {
      CoreUtilsCookies.setCookie('verification_method_wifi', val?.verificationMethod)
      MutationSendOTP.mutate(
        {
          captcha: '',
          ip: ipFrom,
          phoneNumber: phoneNumber,
          deviceId: cookiesDeviceId,
          verificationMethod: val?.verificationMethod
        },
        {
          onSuccess(data) {
            if (data?.data?.status === 200) {
              router.push('/otp')
            } else {
              setStateAlert(prev => ({
                ...prev,
                isOpen: true,
                message: data?.data?.body?.message ?? 'Error',
                status: 'error'
              }))
            }
          }
        }
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cookiesDeviceId, phoneNumber, router, ipAddress, ipFrom]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <ThemeProvider theme={theme}>
          <main className='flex flex-col mt-5 my-10 justify-center items-center px-2 sm:px-4 w-full'>
            <div className='flex flex-col mt-4 mx-4 text-center max-w-[375px]'>
              <div className='flex flex-col justify-left items-start'>
                <p className='text-xl text-white-100 font-semibold'>Verification</p>
                <p className='text-sm text-white-50 font-regular'>A verification code will be sent to your ?</p>
              </div>
              <form onSubmit={handleSubmit(onSubmitFormData)}>
                <div className='mt-7 mb-8'>
                  <MUI.FormControl fullWidth required>
                    <MUI.RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      className='text-white-100'
                      onChange={(e: any) => {
                        e.target.value === 'whatsapp'
                          ? setValue('verificationMethod', 'WHATSAPP')
                          : setValue('verificationMethod', 'SMS')
                      }}
                    >
                      {/* <MUI.FormControlLabel
                        value='whatsapp'
                        control={<MUI.Radio color='success' size='small' />}
                        label='Whatsapp'
                      /> */}
                      <MUI.FormControlLabel
                        value='sms'
                        control={<MUI.Radio color='success' size='small' />}
                        label='SMS'
                      />
                    </MUI.RadioGroup>
                  </MUI.FormControl>
                </div>
                {errors?.verificationMethod && (
                  <MUI.FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.verificationMethod?.message}</>
                  </MUI.FormHelperText>
                )}

                <div className='mt-auto w-[147px]'>
                  <COMPONENT.Button label='Send OTP' variant='sp-purple' size='xl' handleOnClick={() => {}} />
                </div>
              </form>
            </div>
          </main>
        </ThemeProvider>
      </>
    )
  }, [errors?.verificationMethod, handleSubmit, onSubmitFormData, setValue])

  return (
    <main className='flex flex-col'>
      <COMPONENT.Container className='flex flex-col space-y-6 my-8'>
        <COMPONENT.BaseContainer>
          {RenderMain}
          {/* <COMPONENT.Footer /> */}
          <COMPONENT.AlertToast
            open={isOpen}
            message={message}
            handleClose={() =>
              setStateAlert(prev => ({
                ...prev,
                isOpen: !isOpen
              }))
            }
            status={status}
          />
        </COMPONENT.BaseContainer>
      </COMPONENT.Container>
    </main>
  )
}
