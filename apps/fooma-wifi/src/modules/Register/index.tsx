import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import * as MUI from '@mui/material'
import * as SVG from '@/configs/Svgs'
import * as COMPONENT from '@/components/index'
import { useForm } from 'react-hook-form'
import { IPropsRegister } from './types'
import { get } from 'lodash'
import CustomModal from './CustomModal'
import * as CoreHookMenu from '@/hooks'
import * as CoreUtilsCookies from '@/utils/cookie'
import { IPropsAlert } from '../Verification/types'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { uuidv4 } from '@/utils/commons'
import { useRouter, useSearchParams } from 'next/navigation'
import { PhoneNumberUtil, PhoneNumberFormat } from 'google-libphonenumber'

const phoneUtil = PhoneNumberUtil.getInstance()

interface PhoneNumberInfo {
  isValid: boolean
  phoneNumber: string
  countryIso2: string
  countryIso3: string
  countryCode: number
}

export const isValidNumberPhone = (number: string): PhoneNumberInfo => {
  const obj: PhoneNumberInfo = {
    isValid: false,
    phoneNumber: '',
    countryIso2: '',
    countryIso3: '',
    countryCode: 0
  }

  try {
    const parsedPhone = phoneUtil.parse(number)
    const formattedPhone = phoneUtil.format(parsedPhone, PhoneNumberFormat.INTERNATIONAL)
    const numberExtract = phoneUtil.parseAndKeepRawInput(formattedPhone)

    obj.isValid = phoneUtil.isValidNumber(numberExtract)
    obj.phoneNumber = number
    obj.countryIso2 = phoneUtil.getRegionCodeForNumber(numberExtract) || '' // Assign empty string if undefined

    // Check if getCountryCode() returns undefined before assigning it
    const countryCode = numberExtract.getCountryCode()
    if (countryCode !== undefined) {
      obj.countryCode = countryCode
    } else {
      // Handle the case where countryCode is undefined
      // For example, set a default value or handle this case based on your requirements
      // obj.countryCode = DEFAULT_COUNTRY_CODE;
    }

    obj.countryIso3 = obj.countryIso2 // Assuming same value for countryIso3

    return obj
  } catch (error) {
    return obj
  }
}

export default function Register() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const generateID = uuidv4()
  const cookiesDeviceId = CoreUtilsCookies.getCookie('devices_id_wifi')
  const [phoneCode, setPhoneCode] = useState('+62')
  const { executeRecaptcha } = useGoogleReCaptcha()
  const [phoneNumber, setPhoneNumber] = useState('')
  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()
  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [ipAddress, setIpAddress] = useState<string | null>('')
  const [ipFrom, setIpFrom] = useState<string | null>('')
  const [textError, setTextError] = useState<string | null>('')
  const MutationCheckedRegister = CoreHookMenu.usePostCheckedRegister()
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
    register,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    formState: { errors }
  } = useForm<IPropsRegister>({})

  // Snapshot
  useEffect(() => {
    SnapshotCountryCodes.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataCountryCodes(response?.data?.data || [])
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onChangePhoneNumber = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const check = isValidNumberPhone(`${phoneCode}${e.target.value}`)
      const regex = /^[0-9\b]+$/

      if (e.target.value === '' || regex.test(e.target.value)) {
        if (!check?.isValid) {
          setTextError('Number not valid')
        } else {
          if (check?.phoneNumber === '' && e?.target?.value === '') {
            setTextError('')
          }
          setTextError('')
        }
        setPhoneNumber(e.target.value)
        setValue('phoneNumber', e.target.value)
        clearErrors('phoneNumber')
      }
    },
    [clearErrors, phoneCode, setValue]
  )

  // const WhiteDatePicker = styled(MUI.TextField)(({ theme }) => ({
  //   '& input[type="date"]::-webkit-calendar-picker-indicator': {
  //     filter: 'invert(100%)'
  //   },
  //   color: 'rgba(255, 255, 255, 0.8)',
  //   width: '100%',
  //   background: 'transparent',
  //   border: 'none',
  //   '&:focus': {
  //     outline: 'none'
  //   },
  //   label: { color: 'rgba(255, 255, 255, 0.5)' },
  //   input: { color: 'rgba(255, 255, 255, 0.8)' }
  // }))

  const onSubmitFormData = useCallback(
    (val: IPropsRegister) => {
      MutationCheckedRegister.mutate(
        {
          captcha: '',
          ip: ipFrom,
          phoneNumber: phoneCode?.replace(/\+/g, '') + val?.phoneNumber,
          source: 'FOOMA-WIFI'
        },
        {
          onSuccess(data) {
            if (data?.data?.status === 200) {
              CoreUtilsCookies.setCookie('register_wifi_name', val?.name)
              CoreUtilsCookies.setCookie('register_wifi_phoneNumber', phoneCode?.replace(/\+/g, '') + val?.phoneNumber)
              CoreUtilsCookies.setCookie('register_wifi_email', val?.email)
              router.push('/verification')
            } else {
              const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
              if (!regex.test(val?.email)) {
                setError('email', { type: 'error', message: 'Email not valid' })
              }
              setError('phoneNumber', { type: 'error', message: 'Number has been registered, Please login.' })
            }
          },
          onError() {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!regex.test(val?.email)) {
              setError('email', { type: 'error', message: 'Email not valid' })
            }
            setError('phoneNumber', { type: 'error', message: 'Number has been registered, Please login.' })
          }
        }
      )
    },
    [MutationCheckedRegister, ipFrom, phoneCode, router, setError]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <main className='flex flex-col mt-5 my-10 justify-center items-center px-2 sm:px-4 w-full'>
          <COMPONENT.Header />
          <div className='flex flex-col mt-4 mx-4 text-center max-w-[375px]'>
            <p className='text-base text-white-100 font-regular'>
              You are registering as an Ismaya member, which will give you access to a Fooma account.
            </p>
            <form onSubmit={handleSubmit(onSubmitFormData)}>
              <div className='mt-7 mb-8'>
                <div className='flex w-full overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50'>
                  <MUI.TextField
                    id='filled-basic'
                    label='Name'
                    variant='filled'
                    type='name'
                    InputProps={{
                      disableUnderline: true
                    }}
                    {...register('name', {
                      required: 'Name is required'
                    })}
                    onChange={e => {
                      clearErrors('name')
                      setValue('name', e?.target?.value)
                    }}
                    sx={{
                      width: '100%',
                      input: { color: 'rgba(255, 255, 255, 0.8)' },
                      label: { color: 'rgba(255, 255, 255, 0.5)' },
                      background: { color: 'transparent' }
                    }}
                    color='error'
                    error={get(errors, 'name.message', '') === '' ? false : true}
                  />
                </div>
                {errors?.name && (
                  <MUI.FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.name?.message}</>
                  </MUI.FormHelperText>
                )}
              </div>
              <div className='mt-7 mb-8'>
                <div className='flex w-full overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50'>
                  <div
                    onClick={() => setIsCountryCodesVisible(true)}
                    className='flex items-center justify-center h-auto px-2 space-x-1 w-max bg-white-12 text-white-100'
                  >
                    <span>{phoneCode}</span>
                    <div className='flex-none w-6 h-6 rotate-90'>
                      <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
                    </div>
                  </div>
                  <div className='flex items-center justify-center h-auto space-x-1 grow text-white-100'>
                    <MUI.TextField
                      id='filled-basic'
                      label='Phone Number'
                      variant='filled'
                      value={phoneNumber}
                      type='tel'
                      InputProps={{
                        disableUnderline: true
                      }}
                      {...register('phoneNumber', {
                        required: 'Phone number is required'
                      })}
                      onChange={onChangePhoneNumber}
                      sx={{
                        width: '100%',
                        input: { color: 'rgba(255, 255, 255, 0.8)' },
                        label: { color: 'rgba(255, 255, 255, 0.5)' },
                        background: { color: 'transparent' }
                      }}
                      color='error'
                      error={get(errors, 'phoneNumber.message', '') === '' ? false : true}
                    />
                  </div>
                </div>
                {errors?.phoneNumber && (
                  <MUI.FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.phoneNumber?.message}</>
                  </MUI.FormHelperText>
                )}
                {phoneNumber && textError && (
                  <MUI.FormHelperText sx={{ color: 'error.main' }}>
                    <>{textError}</>
                  </MUI.FormHelperText>
                )}
              </div>
              {/* <div className='mt-7 mb-8'>
                <div className='flex w-full overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50'>
                  <WhiteDatePicker
                    id='date'
                    label='Date of Birth'
                    variant='filled'
                    type='date'
                    InputProps={{
                      disableUnderline: true
                    }}
                    {...register('dob', {
                      required: 'Date of birthday is required'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'dob.message', '') === '' ? false : true}
                  />
                </div>
                {errors?.dob && (
                  <MUI.FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.dob?.message}</>
                  </MUI.FormHelperText>
                )}
              </div> */}
              <div className='mt-7 mb-8'>
                <div className='flex w-full overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50'>
                  <MUI.TextField
                    id='filled-basic'
                    label='Email'
                    variant='filled'
                    type='email'
                    InputProps={{
                      disableUnderline: true
                    }}
                    {...register('email', {
                      required: 'Email is required'
                    })}
                    onChange={e => {
                      clearErrors('email')
                      setValue('email', e?.target?.value)
                    }}
                    sx={{
                      width: '100%',
                      input: { color: 'rgba(255, 255, 255, 0.8)' },
                      label: { color: 'rgba(255, 255, 255, 0.5)' },
                      background: { color: 'transparent' }
                    }}
                    color='error'
                    error={get(errors, 'email.message', '') === '' ? false : true}
                  />
                </div>
                {errors?.email && (
                  <MUI.FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.email?.message}</>
                  </MUI.FormHelperText>
                )}
              </div>

              <div className='mt-auto'>
                <COMPONENT.Button label='Register and connect' variant='sp-purple' size='xl' handleOnClick={() => {}} />
              </div>
            </form>
            <div className='mt-5 cursor-pointer' onClick={() => router.push('/')}>
              <p className='text-sm text-white-100 font-semibold'>Already have an account?</p>
            </div>
          </div>
        </main>
      </>
    )
  }, [
    clearErrors,
    errors,
    handleSubmit,
    onChangePhoneNumber,
    onSubmitFormData,
    phoneCode,
    phoneNumber,
    register,
    router,
    setValue,
    textError
  ])

  return (
    <>
      <CustomModal.CountryCodes
        open={isCountryCodesVisible}
        onChange={setPhoneCode}
        data={dataCountryCodes}
        onClose={() => setIsCountryCodesVisible(false)}
        value={phoneCode}
      />
      <main className='flex flex-col'>
        <COMPONENT.Container className='flex flex-col space-y-5 my-6'>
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
    </>
  )
}
