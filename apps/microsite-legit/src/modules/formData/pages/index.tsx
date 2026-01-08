import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  BaseContainer,
  Button,
  InputText,
  InputHandphone,
  TextXXL,
  AlertToast,
  SwitchLang,
  DatePickerMobile,
  Loading
} from '@components/index'
import Stack from '@mui/material/Stack'
import Image from 'next/image'
import dayjs, { Dayjs } from 'dayjs'
import { useRouter } from 'next/router'
import Checklist from '@assets/images/register/Checklist.png'
import { IsValidEmail, ShowNumberPhoneSplit, useMount, usePrevious } from '@utils/commons'
import { SmartFrenXIsmaya, IconGlobe, PersonalData360 } from '@configs/Images'
import classNames from 'classnames'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import { actions as RegisterActions } from '@modules/formData/stores'
import { get, isNull } from 'lodash'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { useTranslation } from 'next-i18next'

interface DOMEvent<T extends EventTarget> extends Event {
  readonly target: T
}

interface IPropsAlert {
  isOpen: boolean
  status: 'success' | 'info' | 'warning' | 'error'
  message: string
}

const MainRegister = () => {
  const router = useRouter()
  const { t, i18n } = useTranslation('')
  const { executeRecaptcha } = useGoogleReCaptcha()
  const dispatch = useAppDispatch()
  const [valueDob, setValueDob] = useState<Dayjs | null>(null)
  const [isSubmit, setSubmit] = useState(false)
  const [state, setState] = useState({
    fullname: '',
    email: ''
  })
  const { step2, step3, partner } = useAppSelector(state => state.bootstrap)
  const { RegisterOnRequestResponseError } = useAppSelector(state => state.register)

  const { action, RegisterOnRequestResponse } = useAppSelector(state => state.register)
  const { phoneNumber } = step2
  const { token } = step3
  const [stateAlert, setStateAlert] = useState<IPropsAlert>({
    isOpen: false,
    message: '',
    status: 'error'
  })
  const { status, isOpen, message } = stateAlert

  const prevAction = usePrevious(action)

  useMount(() => {
    if (!step3.status) {
      router.replace('/')
    }
  })

  const messageErrorRegister = get(RegisterOnRequestResponseError, 'body.errors.0.message', 'Failed Register')
  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: any | 0 = {
        [RegisterActions.RegisterOnRequestSucces.type]: () => {
          const pin: string = get(RegisterOnRequestResponse, 'body.pin', '')
          if (pin.length === 6) {
            router.replace({
              pathname: '/thankyou'
            })
          }
          setSubmit(false)
        },
        [RegisterActions.RegisterOnRequestFailed.type]: () => {
          setStateAlert(prevState => ({
            ...prevState,
            status: 'error',
            vertical: 'top',
            isOpen: true,
            horizontal: 'center',
            message: messageErrorRegister
          }))
          setSubmit(false)
        },
        DEFAULT: () => {}
      }

      return (Actions[Action ?? 0] || Actions.DEFAULT)()
    },
    [RegisterOnRequestResponse, messageErrorRegister, router]
  )

  useEffect(() => {
    if (prevAction && prevAction !== action) {
      onActionChange(action)
    }
  }, [action, onActionChange, prevAction])

  const onChangeText = useCallback((val: DOMEvent<HTMLInputElement>, param: string) => {
    setState(prevState => ({
      ...prevState,
      [param]: val.target.value
    }))
  }, [])

  const submit = useCallback(async () => {
    const { fullname, email } = state
    if (fullname.length > 3 && IsValidEmail(email) && !isNull(valueDob)) {
      if (!executeRecaptcha) {
        console.log('Execute recaptcha not yet available')
        return
      }
      setSubmit(true)
      const captcha = await executeRecaptcha('__EventRegisterMember_Legit')
      dispatch(
        RegisterActions.RegisterOnRequest({
          captcha: captcha,
          phoneNumber: step2.phoneNumber,
          fullname: fullname,
          email,
          status: step2.status,
          tokenX: token,
          dateOfBirth: dayjs(valueDob).format('YYYY-MM-DD').toString(),
          partnerName: partner
        })
      )
    }
  }, [dispatch, executeRecaptcha, partner, state, step2.phoneNumber, step2.status, token, valueDob])

  const renderBottomContainer = useCallback(() => {
    console.log('valueDob>>renderBottomContainer', dayjs(valueDob).format('DD/MM/YYYY'))
    console.log('valueDob>>renderBottomContainer', isNull(valueDob))
    return (
      <div className='px-3 py-4 mb-4 text-center'>
        <Button
          disabled={
            isSubmit ||
            state.fullname.length < 4 ||
            state.email.length < 10 ||
            !IsValidEmail(state.email) ||
            isNull(valueDob)
          }
          href='/thankyou'
          onPress={submit}
        >
          <TextXXL>Register</TextXXL>
        </Button>
      </div>
    )
  }, [valueDob, isSubmit, state.fullname.length, state.email, submit])

  const RenderHeader = useMemo(() => {
    return (
      <div>
        <div className='relative p-4 -mt-6 bg-white rounded-3xl'>
          <div className='container mt-6'>
            <Image className='image' src={SmartFrenXIsmaya} alt='ads-banner' />
            <div className='flex-1'>
              <div className='text-lg text-left font-Circular font-semi-normal text-green-soft'>
                {t('formData.step1of2')}
              </div>
              <div className='font-Circular text-left font-semi-normal text-black-dark mb-[26px] text-2xl'>
                {t('formData.fill')}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }, [t])

  const RenderForm = useMemo(() => {
    return (
      <Stack spacing={1}>
        <div className='flex flex-row'>
          <InputHandphone
            value={ShowNumberPhoneSplit(phoneNumber)}
            onChange={(val: object) => {
              console.log('val', val)
            }}
            type='tel'
            className='w-auto'
            classNameDiv='font-Circular mt-5 mr-3'
            placeholder={t('formData.phoneNumber')}
            disabled
          />
          <div className='pr-5 mt-6'>
            <figure className='image'>
              <picture>
                <Image className='image' src={Checklist} alt='icon-checklist' />
              </picture>
            </figure>
          </div>
        </div>
        <InputText
          value={state.fullname}
          onChange={val => onChangeText(val, 'fullname')}
          placeholder={t('formData.fullname')}
          errorText={'errMobilePhoneNumber'}
          className='w-auto'
          helperText='minimal 4 character'
        />

        <div className='mx-4'>
          <DatePickerMobile
            label={t('formData.dob')}
            required
            value={valueDob ? valueDob : ''}
            onChange={setValueDob}
            min={new Date(new Date().getFullYear() - 65, 0, 1)}
            max={new Date()}
            lang={i18n.language}
          />
        </div>

        <div className='flex flex-row'>
          <InputText
            type='email'
            value={state.email}
            onChange={val => onChangeText(val, 'email')}
            placeholder={t('formData.email')}
            errorText={'errMobilePhoneNumber'}
            className='w-auto'
          />

          <div
            className={classNames('pr-5 mt-6', {
              hidden: !IsValidEmail(state.email)
            })}
          >
            <figure className='image'>
              <picture>
                <Image className='image' src={Checklist} alt='icon-checklist' />
              </picture>
            </figure>
          </div>
        </div>
      </Stack>
    )
  }, [i18n.language, onChangeText, phoneNumber, state.email, state.fullname, t, valueDob])

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        bottomContainer={renderBottomContainer()}
        seoTitle='partnership form data'
        seoSlug='form-data'
        seoDesc=''
        seoLang={i18n.language}
        // onBackPress={() => router.back()}
      >
        {isSubmit ? <Loading title='loading..' visible={true} /> : null}

        <div className='flex flex-row absolute top-[20px] pr-4 right-0 z-20 '>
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
                <Image className='image' src={PersonalData360} alt='registration-sm' />
              </div>
              <div className='md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden'>
                <Image className='image' src={PersonalData360} alt='personal-data-md' />
              </div>
              <div className='lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden'>
                <Image className='image' src={PersonalData360} alt='personal-data-lg' />
              </div>
              <div className='xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden'>
                <Image className='image' src={PersonalData360} alt='personal-data-xl' />
              </div>
              <div className='2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden'>
                <Image className='image' src={PersonalData360} alt='personal-data-2xl' />
              </div>
            </picture>
          </figure>
        </div>
        {RenderHeader}
        {RenderForm}
        <AlertToast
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
      </BaseContainer>
    )
  }, [renderBottomContainer, i18n.language, isSubmit, RenderHeader, RenderForm, isOpen, message, status])

  return RenderMain
}

export default MainRegister
