/* eslint-disable react/no-unescaped-entities */

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { BaseContainer, OtpInput, Button, Loading, AlertToast, SwitchLang } from '@components/index'
import Image from 'next/image'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import { get, size, isEmpty } from 'lodash'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { useTimer } from 'react-timer-hook'
import { actions as OtpActions } from '@modules/verifyOtp/stores'
import { actions as BootstrapActions } from '@bootstraps/stores'
import { ShowNumberPhoneSplit, useMount, usePrevious } from '@utils/commons'
import { IconGlobe, Registration360 } from '@configs/Images'
import { useTranslation } from 'next-i18next'
import { event } from 'nextjs-google-analytics'

const expiredOTP = 120

interface IPropsAlert {
  open: boolean
  status: 'success' | 'info' | 'warning' | 'error'
  message: string
}

export default function MainComponent() {
  const router = useRouter()
  const { t, i18n } = useTranslation('')

  const { OnRequestOtpFetch, actionVerify, OnRequestOtpResponse, OnRequestVerifyOtpResponse } = useAppSelector(
    state => state.otp
  )
  const { step2, otpIsSend } = useAppSelector(state => state.bootstrap)

  const dispatch = useAppDispatch()
  const { executeRecaptcha } = useGoogleReCaptcha()
  const [otp, setOtp] = useState('')
  const [time, setTime] = useState<Date>(new Date())
  // const [onLoad, setOnLoad] = useState(false);
  const [state, setState] = useState<IPropsAlert>({
    open: false,
    message: '',
    status: 'error'
  })
  const { status, open, message } = state

  const prevActionVerify = usePrevious(actionVerify)

  useMount(() => {
    if (isEmpty(step2.phoneNumber)) {
      router.replace('/djournal')
    }
  })

  const statusIsNumber: string = step2.status
  const phoneNumber: string = step2.phoneNumber

  const OtpIsSuccessSend: boolean = get(OnRequestOtpResponse, 'body.data.sendOTP.success', true)

  useEffect(() => {
    if (OnRequestOtpFetch) {
      return
    }
    if (OtpIsSuccessSend) {
      event('otp_send_success', {
        category: 'verify_otp',
        label: phoneNumber
      })
      dispatch(OtpActions.setResetOnRequestVerifyOtpResponse({}))
      return
    }
    event('otp_send_failed', {
      category: 'verify_otp',
      label: phoneNumber
    })

    setState(prevState => ({
      ...prevState,
      status: 'error',
      vertical: 'top',
      open: true,
      horizontal: 'center',
      message: i18n.language === 'en' ? 'Failed Send OTP' : 'Otp gagal terkirim'
    }))
    dispatch(OtpActions.setResetOnRequestVerifyOtpResponse({}))
  }, [OnRequestOtpFetch, OtpIsSuccessSend, dispatch, i18n.language, phoneNumber])

  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: number | any = {
        [OtpActions.OnRequestVerifyOtpSucces.type]: () => {
          const objIsEmpty = isEmpty(get(OnRequestVerifyOtpResponse, 'body.data'))

          if (objIsEmpty) {
            const messageError = get(OnRequestVerifyOtpResponse, 'body.errors.0.message', 'Error')
            setState(prevState => ({
              ...prevState,
              status: 'error',
              vertical: 'top',
              open: true,
              horizontal: 'center',
              message: messageError
            }))
            return
          }

          router.replace({
            pathname: '/djournal/form-data'
          })
        },
        [OtpActions.OnRequestVerifyOtpFailed.type]: () => {
          setState(prevState => ({
            ...prevState,
            status: 'error',
            vertical: 'top',
            open: true,
            horizontal: 'center',
            message: 'Code OTP is wrong'
          }))
        },
        [OtpActions.OnRequestOtpSucces.type]: () => {
          setState(prevState => ({
            ...prevState,
            status: get(OnRequestOtpResponse, 'body.data.sendOTP.success', true) === true ? 'info' : 'error',
            vertical: 'top',
            open: true,
            horizontal: 'center',
            message:
              get(OnRequestOtpResponse, 'body.data.sendOTP.success', true) === true ? 'success send' : 'failed send'
          }))
        },
        DEFAULT: () => {}
      }
      return (Actions[Action ?? 0] || Actions.DEFAULT)()
    },
    [OnRequestOtpResponse, OnRequestVerifyOtpResponse, router]
  )

  useEffect(() => {
    if (prevActionVerify && prevActionVerify !== actionVerify) {
      onActionChange(actionVerify)
    }
  }, [actionVerify, onActionChange, prevActionVerify])

  const submitHandler = useCallback(async () => {
    if (!executeRecaptcha) {
      console.log('Execute recaptcha not yet available')
      return
    }

    const captcha = await executeRecaptcha('__EventVerifyOtp_Legit')

    if (captcha) {
      dispatch(
        OtpActions.OnRequestVerifyOtp({
          phoneNumber: phoneNumber,
          captcha,
          otp
        })
      )
    }
  }, [dispatch, executeRecaptcha, otp, phoneNumber])

  useEffect(() => {
    if (otp?.length >= 4 && phoneNumber?.length) {
      submitHandler()
    }
  }, [OtpIsSuccessSend, otp, phoneNumber, submitHandler])

  const sendOtp = useCallback(
    async (status: string, phoneNumber: string) => {
      if (!executeRecaptcha) {
        console.log('Execute recaptcha not yet available')
        return
      }
      const captcha = await executeRecaptcha('__EventSendOtp_Legit')
      if (status === 'NOT_REGISTERED' && !OnRequestOtpFetch && !otpIsSend && captcha) {
        dispatch(OtpActions.OnRequestOtp({ phoneNumber: phoneNumber, captcha }))
        dispatch(BootstrapActions.BootstrapSetOtp(true))
      }
    },
    [OnRequestOtpFetch, dispatch, executeRecaptcha, otpIsSend]
  )

  const { restart, minutes, seconds } = useTimer({
    expiryTimestamp: time,
    onExpire: () => {
      console.log('onExpire')
      //  setOnLoad(true);
      // setSendOtp(false);
      dispatch(BootstrapActions.BootstrapSetOtp(false))
      // sendOtp(statusIsNumber, phoneNumber);
      // startTimer({ seconds: expiredOTP });
      // setOnLoad(false);
      return
    }
  })

  const startTimer = useCallback(({ seconds = expiredOTP }) => {
    const time = new Date()
    time.setSeconds(time.getSeconds() + seconds)
    setTime(time)
    restart(time)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    startTimer({ seconds: expiredOTP })
  }, [phoneNumber, sendOtp, startTimer, statusIsNumber])

  const parseTime = (time: any) => {
    time = String(time)
    return time.length === 1 ? '0' + time : time
  }

  const renderBottomContainer = useMemo(() => {
    const sendWording = `${t('otp.resendOtp')} ${parseTime(minutes)} : ${parseTime(seconds)}`
    const sendWordingResend = `${t('otp.resentManualOTp')}`

    return (
      <div className='px-3 py-4 mb-4 text-center' onClick={() => {}}>
        <Button
          href='/form-data'
          disabled={otp.length !== 4 || size(phoneNumber) === 0 || !OtpIsSuccessSend}
          onPress={() => {}}
        >
          <div className='text-base font-Circular white-light font-semi-normal'>{t('otp.button')}</div>
        </Button>
        <div
          className='pt-2 text-lg font-Circular text-green-soft'
          onClick={() => {
            if (!OnRequestOtpFetch && !otpIsSend) {
              // setOnLoad(true);
              // setSendOtp(true);
              sendOtp(statusIsNumber, phoneNumber)
              startTimer({ seconds: expiredOTP })
              // setOnLoad(false);
            }
          }}
        >
          {otpIsSend && !onload ? sendWording : sendWordingResend}
        </div>
      </div>
    )
  }, [
    t,
    minutes,
    seconds,
    otp.length,
    phoneNumber,
    OtpIsSuccessSend,
    otpIsSend,
    OnRequestOtpFetch,
    sendOtp,
    statusIsNumber,
    startTimer
  ])

  const RenderHeader = useMemo(() => {
    return (
      <div>
        <div className='bg-white rounded-3xl relative  p-4 -mt-6 h-[40px]'>
          <div className='container'>
            <div className='items-center justify-center flex-1'>
              <div className='text-lg text-center font-Circular text-green-soft '>
                {t('otp.sendto')} {ShowNumberPhoneSplit(step2.phoneNumber)}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }, [step2.phoneNumber, t])

  const OnChangeText = useCallback((val: string) => {
    setOtp(val)
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        bottomContainer={renderBottomContainer}
        onBackPress={() => router.back()}
        seoTitle='partnership verify otp'
        seoSlug='verify-otp'
        seoDesc=''
        seoLang={i18n.language}
      >
        {OnRequestOtpFetch ? <Loading title='loading..' visible={true} /> : null}

        <div className='flex flex-row absolute top-[20px] xl:pr-[420px] lg:pr-[250px] md:pr-[180px] sm:pr-[130px] pr-4 right-0 z-20 '>
          <figure className='image'>
            <picture>
              <div className='text-right mt-0.5 mr-0.5 sm:block md:hidden lg:hidden xl:hidden 2xl:hidden'>
                <Image className='image' src={IconGlobe} alt='globe' />
              </div>
            </picture>
          </figure>
          <SwitchLang />
        </div>
        <div>
          <figure className='image'>
            <picture>
              <div className='sm:block md:hidden lg:hidden xl:hidden 2xl:hidden'>
                <Image className='image' src={Registration360} alt='registration-sm' />
              </div>
              <div className='md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden'>
                <Image className='image' src={Registration360} alt='registration-md' />
              </div>
              <div className='lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden'>
                <Image className='image' src={Registration360} alt='registration-lg' />
              </div>
              <div className='xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden'>
                <Image className='image' src={Registration360} alt='registration-xl' />
              </div>
              <div className='2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden'>
                <Image className='image' src={Registration360} alt='registration-2xl' />
              </div>
            </picture>
          </figure>
        </div>
        {RenderHeader}

        <div className='p-4'>
          <OtpInput classCustom='mt-8 w-full text-gray-200' auto={true} value={otp} onlyNum onChange={OnChangeText} />
        </div>
        <AlertToast
          open={open}
          message={message}
          handleClose={() =>
            setState(prev => ({
              ...prev,
              open: !open
            }))
          }
          status={status}
        />
      </BaseContainer>
    )
  }, [
    OnChangeText,
    OnRequestOtpFetch,
    RenderHeader,
    i18n.language,
    message,
    open,
    otp,
    renderBottomContainer,
    router,
    status
  ])

  return RenderMain
}
