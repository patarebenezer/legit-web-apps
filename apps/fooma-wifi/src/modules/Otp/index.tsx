import React, { useCallback, useMemo, useState, useEffect } from 'react'
import * as COMPONENT from '@/components/index'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTimer } from 'react-timer-hook'
import * as CoreHookMenu from '@/hooks'
import { IPropsAlert } from './types'
import * as CoreUtilsCookies from '@/utils/cookie'
import { size } from 'lodash'
import { uuidv4 } from '@/utils/commons'
import { WA_CS, autoLogin } from '@/utils/constants'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'

export default function OTP() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [otp, setOtp] = useState('')
  const { executeRecaptcha } = useGoogleReCaptcha()
  const [time, setTime] = useState<Date>(new Date())
  const phoneNumber = CoreUtilsCookies.getCookie('register_wifi_phoneNumber')
  const fullName = CoreUtilsCookies.getCookie('register_wifi_name')
  const email = CoreUtilsCookies.getCookie('register_wifi_email')
  const cookiesDeviceId = CoreUtilsCookies.getCookie('devices_id_wifi')
  const verificationMethod = CoreUtilsCookies.getCookie('verification_method_wifi')
  const MutationSendOTP = CoreHookMenu.usePostSendOTP()
  const generateID = uuidv4()
  const MutationRegister = CoreHookMenu.usePostRegister()
  const [ipAddress, setIpAddress] = useState<string | null>('')
  const [ipFrom, setIpFrom] = useState<string | null>('')
  const [stateAlert, setStateAlert] = useState<IPropsAlert>({
    isOpen: false,
    message: '',
    status: 'error'
  })
  const { status, isOpen, message } = stateAlert

  useEffect(() => {
    if (!cookiesDeviceId) {
      CoreUtilsCookies.setCookie('devices_id_wifi', generateID)
    }
  }, [generateID, cookiesDeviceId])

  useEffect(() => {
    setIpAddress(searchParams?.get('ip'))
    setIpFrom(searchParams?.get('ipFrom'))
  }, [searchParams])

  const expiredOTP = 120

  const { restart, minutes, seconds } = useTimer({
    expiryTimestamp: time,
    onExpire: () => {
      console.log('onExpire')
      return
    }
  })

  const toWhatsApp = () => {
    if (typeof window !== 'undefined') {
      const message = 'Hello, how can I help you?'
      const url = `https://wa.me/${WA_CS}?text=${encodeURIComponent(message)}`
      window.open(url, '_blank')
    }
  }

  const startTimer = useCallback(({ seconds = expiredOTP }) => {
    const time = new Date()
    time.setSeconds(time.getSeconds() + seconds)
    setTime(time)
    restart(time)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    startTimer({ seconds: expiredOTP })
  }, [startTimer])

  const parseTime = (time: any) => {
    time = String(time)
    return time.length === 1 ? '0' + time : time
  }

  const submitHandler = useCallback(async () => {
    MutationRegister.mutate(
      {
        captcha: '',
        fullname: fullName,
        ip: ipFrom,
        email: email,
        dateOfBirth: '',
        deviceId: cookiesDeviceId,
        source: 'FOOMA-WIFI',
        phoneNumber: phoneNumber,
        otp: otp
      },
      {
        onSuccess(data) {
          if (data?.data?.status === 200) {
            if (typeof window !== 'undefined') {
              router.replace(`${autoLogin}?userName=${phoneNumber}&ip=${ipAddress}`)
            }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullName, email, cookiesDeviceId, phoneNumber, otp, router, ipAddress, ipFrom])

  useEffect(() => {
    if (otp?.length >= 4 && phoneNumber?.length) {
      submitHandler()
    }
  }, [otp, phoneNumber, submitHandler])

  const onSubmitFormDataResend = useCallback(() => {
    MutationSendOTP.mutate(
      {
        captcha: '',
        phoneNumber: phoneNumber,
        deviceId: cookiesDeviceId,
        ip: ipFrom,
        verificationMethod: verificationMethod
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cookiesDeviceId, ipAddress, executeRecaptcha, phoneNumber, router, verificationMethod, ipFrom])

  const renderBottomContainer = useMemo(() => {
    const sendWording = `${parseTime(minutes)} : ${parseTime(seconds)}`
    return (
      <div className='flex flex-col mt-4 mx-4 text-center w-full sm:w-1/2'>
        <div className='pt-2'>
          <p className='text-base text-white-80 font-regular'>Your code will expire in </p>
          <p className='text-2xl text-white-100 font-regular'>{sendWording}</p>
        </div>
        <div className='mt-4'>
          <p className='text-sm text-white-80 font-regular'>Didn’t get OTP?</p>
          <p className='text-sm text-white-80 font-regular'>Resend otp via SMS or chat our help center</p>
        </div>
        <div className='flex w-full justify-center items-center gap-x-3 mt-6'>
          <div className='mt-auto'>
            <COMPONENT.Button
              label={`Resend via ${verificationMethod}`}
              variant='sp-purple'
              size='sm'
              disabled={otp.length !== 4 || size(phoneNumber) === 0 || !MutationSendOTP?.isSuccess}
              handleOnClick={() => {
                if (!MutationRegister?.isLoading) {
                  onSubmitFormDataResend()
                  startTimer({ seconds: expiredOTP })
                }
              }}
            />
          </div>
          {/* <div className='mt-auto'>
            <COMPONENT.Button label='Help Center' variant='sp-purple' size='sm' handleOnClick={toWhatsApp} />
          </div> */}
        </div>
      </div>
    )
  }, [
    MutationRegister?.isLoading,
    MutationSendOTP?.isSuccess,
    minutes,
    onSubmitFormDataResend,
    otp.length,
    phoneNumber,
    seconds,
    startTimer,
    verificationMethod
  ])

  const OnChangeText = useCallback((val: string) => {
    setOtp(val)
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <main className='flex flex-col mt-5 my-10 justify-center items-center px-2 sm:px-4 w-full'>
          <COMPONENT.Header />
          <div className='flex flex-col mt-4 mx-4 text-center w-full sm:w-1/2'>
            <p className='text-base text-white-80 font-regular'>OTP code was sent to </p>
            <p className='text-2xl text-white-100 font-regular'>{phoneNumber}</p>
            <div className='p-4'>
              <COMPONENT.OtpInput
                classCustom='mt-8 w-full text-gray-200'
                auto={true}
                value={otp}
                onlyNum
                onChange={OnChangeText}
              />
            </div>
          </div>
          {renderBottomContainer}
        </main>
      </>
    )
  }, [OnChangeText, otp, phoneNumber, renderBottomContainer])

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
