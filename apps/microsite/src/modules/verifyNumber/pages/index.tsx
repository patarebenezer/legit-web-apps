/* eslint-disable react/no-unescaped-entities */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { BaseContainer, Button, InputHandphone, Loading, SwitchLang } from '@components/index'
import Image from 'next/image'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import { actions as VerifyActions } from '@modules/verifyNumber/stores'
import { actions as OtpActions } from '@modules/verifyOtp/stores'
import { actions as BootstrapActions } from '@bootstraps/stores'
import { parseOperator, useMount, usePrevious } from '@utils/commons'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { get, isEmpty } from 'lodash'
import { SmartFrenXIsmaya, IconGlobe, Registration360 } from '@configs/Images'
import { useTranslation } from 'next-i18next'
interface DOMEvent<T extends EventTarget> extends Event {
  readonly target: T
}

const PHONE_NUMBER_REGEX = /^8[1235789][0-9]{7,10}$/

export default function MainComponent() {
  const router = useRouter()
  const { executeRecaptcha } = useGoogleReCaptcha()
  const { step1, partner } = useAppSelector(state => state.bootstrap)
  const { t, i18n } = useTranslation('')
  const { action, VerifyNumberOnRequestResponse, VerifyNumberOnRequestParam } = useAppSelector(state => state.verify)
  const { OnRequestOtpFetch } = useAppSelector(state => state.otp)

  const dispatch = useAppDispatch()
  const [isSubmit, setSubmit] = useState<boolean>(false)
  const [phoneNumber, setPhoneNumber] = useState<string>('')
  const [operator, setOperator] = useState<string | null | undefined>('')
  const [isError, setError] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>('')
  const prevAction = usePrevious(action)

  useMount(() => {
    if (isEmpty(step1.token)) {
      router.replace('/')
    }
  })

  useEffect(() => {
    const _operator = parseOperator(`0${phoneNumber.replace('0', '')}`)
    console.log('operator', _operator)
    setOperator(_operator.operator)
  }, [phoneNumber])

  useEffect(() => {
    // if (
    //   partner.toLowerCase() === 'smartfren' &&
    //   operator !== 'smartfren' &&
    //   operator !== null
    // ) {
    //   setError(true);
    //   setErrorMessage(t('verify.errorNumberValidation'));
    // } else {
    //   setError(false);
    //   setErrorMessage('');
    // }
  }, [operator, partner, t])

  const sendOtp = useCallback(
    async (status: string, phoneNumber: string) => {
      if (!executeRecaptcha) {
        console.log('Execute recaptcha not yet available')
        return
      }
      const captcha = await executeRecaptcha('__EventSendOtp_Legit')
      if (!OnRequestOtpFetch && captcha) {
        dispatch(OtpActions.OnRequestOtp({ phoneNumber: phoneNumber, captcha }))
        dispatch(BootstrapActions.BootstrapSetOtp(true))
      }
    },
    [OnRequestOtpFetch, dispatch, executeRecaptcha]
  )

  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: any | 0 = {
        [VerifyActions.VerifyNumberOnRequestSucces.type]: () => {
          const statusIsNumber: any = get(
            VerifyNumberOnRequestResponse,
            'body.data.checkPhoneNumber.status',
            'NOT_REGISTERED'
          )
          const phoneNumber: any = get(VerifyNumberOnRequestParam, 'phoneNumber', null)
          switch (statusIsNumber) {
            case 'NOT_REGISTERED':
              sendOtp(statusIsNumber, phoneNumber)

              router.push({
                pathname: '/verify-otp'
              })
              break
            case 'REGISTERED':
              router.replace({
                pathname: '/more-rewards'
              })
              break
            case 'CREATE_PIN':
              router.replace({
                pathname: '/more-rewards'
              })
              break
            case 'PIN':
              router.replace({
                pathname: '/more-rewards'
              })
              break
            case 'OTP':
              sendOtp(statusIsNumber, phoneNumber)
              router.push({
                pathname: '/verify-otp'
              })
              break
            default:
              break
          }
          setSubmit(false)
        },
        [VerifyActions.VerifyNumberOnRequestFailed.type]: () => {
          // setLoading(false);
          // alert('oops error');
          setSubmit(false)
        },
        DEFAULT: () => {}
      }

      return (Actions[Action ?? 0] || Actions.DEFAULT)()
    },
    [VerifyNumberOnRequestParam, VerifyNumberOnRequestResponse, router, sendOtp]
  )

  useEffect(() => {
    if (prevAction && prevAction !== action) {
      onActionChange(action)
    }
  }, [action, onActionChange, prevAction])

  const onSubmit = useCallback(async () => {
    if (!executeRecaptcha) {
      console.log('Execute recaptcha not yet available')
      return
    }

    if (!isSubmit) {
      setSubmit(true)
      const _operator = parseOperator(`0${phoneNumber.replace('0', '')}`)
      const captcha = await executeRecaptcha('__EventCheckUserExist_Legit')
      setOperator(_operator.operator)
      if (operator !== null) {
        dispatch(VerifyActions.VerifyNumberOnRequest({ phoneNumber, captcha }))
        return
      }
    }
  }, [dispatch, executeRecaptcha, isSubmit, operator, phoneNumber])

  const onChangetext = useCallback((val: DOMEvent<HTMLInputElement>) => {
    setPhoneNumber(val.target.value)
  }, [])

  const renderBottomContainer = useMemo(() => {
    return (
      <div className='px-3 py-4 mb-4 text-center'>
        <Button
          disabled={
            phoneNumber === '' ||
            (!PHONE_NUMBER_REGEX.test(phoneNumber) && phoneNumber.length > 0) ||
            operator === null ||
            isError
          }
          onPress={onSubmit}
        >
          <div className='text-base font-Circular white-light font-semi-normal'>{t('verify.buttonVerify')}</div>
        </Button>
      </div>
    )
  }, [isError, onSubmit, operator, phoneNumber, t])

  const RenderHeader = useMemo(() => {
    return (
      <div>
        <div className='relative p-4 mb-2 -mt-6 bg-white rounded-3xl'>
          <div className='container mt-6'>
            <div className='flex-1'>
              <Image className='image' src={SmartFrenXIsmaya} alt='ads-banner' />
              <div className='text-lg text-left font-Circular font-semi-normal text-green-soft'>
                {t('verify.step1of2')}
              </div>
              <div className='font-Circular text-left font-semi-normal text-black-dark mb-[26px] text-2xl'>
                {t('verify.verifyNumber')}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }, [t])

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        bottomContainer={renderBottomContainer}
        seoTitle='verify your number'
        seoSlug='verify-number'
        seoDesc=''
        seoLang={i18n.language}
        // onBackPress={() => router.back()}
      >
        {isSubmit ? <Loading title='loading..' visible={true} /> : null}

        <div className='flex flex-row absolute top-[20px] xl:pr-[380px] lg:pr-[250px] md:pr-[200px] pr-4 right-0 z-20 '>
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
        <InputHandphone
          type='tel'
          value={phoneNumber}
          placeholder={t('verify.placeholder')}
          helperText={isError ? errorMessage : t('verify.verifyNumberInfo')}
          className='font-Circular'
          classNameDiv='font-Circular mt-5 mr-5'
          onChange={val => onChangetext(val)}
          color={isError ? 'error' : 'primary'}

          // className="font-Circular bg-slate-600  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        />
      </BaseContainer>
    )
  }, [
    RenderHeader,
    errorMessage,
    i18n.language,
    isError,
    isSubmit,
    onChangetext,
    phoneNumber,
    renderBottomContainer,
    t
  ])

  return RenderMain
}

// export const getServerSideProps = wrapper.getServerSideProps(
//   (store) =>
//     async ({ params }) => {
//       // we can set the initial state from here

//       console.log('State on server', store.getState());

//       return {
//         props: {
//           authState: false,
//         },
//       };
//     },
// );
