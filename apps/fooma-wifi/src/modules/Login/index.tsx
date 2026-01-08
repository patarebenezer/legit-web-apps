import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import * as MUI from '@mui/material'
import * as SVG from '@/configs/Svgs'
import * as COMPONENT from '@/components/index'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { IPropsLogin } from './types'
import { get } from 'lodash'
import CustomModal from './CustomModal'
import * as CoreHookMenu from '@/hooks'
import * as CoreUtilsCookies from '@/utils/cookie'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { autoLogin } from '@/utils/constants'

export default function Login() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { executeRecaptcha } = useGoogleReCaptcha()
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phoneNumber, setPhoneNumber] = useState('')
  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()
  const MutationLogin = CoreHookMenu.usePostLogin()
  const MutationCheckedRegister = CoreHookMenu.usePostCheckedRegister()
  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [ipAddress, setIpAddress] = useState<string | null>('')
  const [ipFrom, setIpFrom] = useState<string | null>('')

  useEffect(() => {
    CoreUtilsCookies.setCookie('register_wifi_name', '')
    CoreUtilsCookies.setCookie('register_wifi_phoneNumber', '')
    CoreUtilsCookies.setCookie('register_wifi_email', '')
    CoreUtilsCookies.setCookie('verification_method_wifi', '')
    CoreUtilsCookies.setCookie('devices_id_wifi', '')
  }, [])

  useEffect(() => {
    setIpAddress(searchParams?.get('ip'))
    setIpFrom(searchParams?.get('ipFrom'))
  }, [searchParams])

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IPropsLogin>({})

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
      setPhoneNumber(e.target.value)
      setValue('phoneNumber', e.target.value)
      clearErrors('phoneNumber')
    },
    [clearErrors, setValue]
  )

  const onSubmitFormData = useCallback(
    (val: IPropsLogin) => {
      MutationCheckedRegister.mutate(
        {
          captcha: '',
          ip: ipFrom,
          phoneNumber: /^\d+$/.test(val?.phoneNumber)
            ? phoneCode?.replace(/\+/g, '') + val?.phoneNumber
            : val?.phoneNumber,
          source: 'FOOMA-WIFI'
        },
        {
          onSuccess(data) {
            if (data?.data?.status === 200) {
              setError('phoneNumber', { type: 'error', message: 'Number not registered, Please register first.' })
            } else {
              MutationLogin.mutate(
                {
                  captcha: '',
                  ip: ipFrom,
                  phoneNumber: phoneCode?.replace(/\+/g, '') + val?.phoneNumber
                },
                {
                  onSuccess() {
                    if (typeof window !== 'undefined') {
                      router.replace(
                        `${autoLogin}?userName=${phoneCode?.replace(/\+/g, '') + val?.phoneNumber}&ip=${ipAddress}`
                      )
                    }
                  },
                  onError() {
                    setError('phoneNumber', {
                      type: 'error',
                      message: 'Number not registered, Please register first.'
                    })
                  }
                }
              )
            }
          },
          onError() {
            MutationLogin.mutate(
              {
                captcha: '',
                ip: ipFrom,
                phoneNumber: phoneCode?.replace(/\+/g, '') + val?.phoneNumber
              },
              {
                onSuccess() {
                  if (typeof window !== 'undefined') {
                    router.replace(
                      `${autoLogin}?userName=${phoneCode?.replace(/\+/g, '') + val?.phoneNumber}&ip=${ipAddress}`
                    )
                  }
                },
                onError() {
                  setError('phoneNumber', {
                    type: 'error',
                    message: 'Number not registered, Please register first.'
                  })
                }
              }
            )
          }
        }
      )
    },
    [MutationCheckedRegister, MutationLogin, ipAddress, ipFrom, phoneCode, router, setError]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <main className='flex flex-col items-center justify-center w-full px-2 my-10 mt-5 sm:px-4'>
          <COMPONENT.Header />

          <div className='flex flex-col mt-4 mx-4 text-center sm:w-[375px] w-full mb-10'>
            <p className='text-base text-white-100 font-regular'>Only for numbers registered with fooma</p>
            <form onSubmit={handleSubmit(onSubmitFormData)} action='10.10.30.1'>
              <div className='mb-8 mt-7'>
                <div className='flex w-full overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50'>
                  <div
                    onClick={() => {
                      setIsCountryCodesVisible(true)
                      clearErrors('phoneNumber')
                    }}
                    className='flex items-center justify-center h-auto px-2 space-x-1 w-max bg-white-12 text-white-100'
                  >
                    <span>{phoneCode}</span>
                    <div className='flex-none w-6 h-6 rotate-90'>
                      <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
                    </div>
                  </div>
                  <div className='flex items-center justify-center h-auto grow text-white-100'>
                    <MUI.TextField
                      id='filled-basic'
                      label='Phone Number'
                      {...register('phoneNumber', {
                        required: 'Phone number is required'
                      })}
                      onChange={onChangePhoneNumber}
                      variant='filled'
                      type='name'
                      value={phoneNumber}
                      InputProps={{
                        disableUnderline: true
                      }}
                      onKeyPress={event => {
                        if (event.key === 'Enter') {
                          const otherElement = document.getElementById('other-element-id')
                          if (otherElement) {
                            otherElement.focus()
                          }
                        }
                      }}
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
              </div>

              <div className='mt-auto'>
                <COMPONENT.Button
                  label='Connect'
                  variant='sp-purple'
                  size='xl'
                  disabled={MutationLogin?.isLoading}
                  handleOnClick={() => {}}
                />
              </div>
            </form>
            <div className='mt-5 cursor-pointer z-100' onClick={() => router.push('/register')}>
              <p className='text-sm font-semibold text-white-100'>Not Register Yet?</p>
            </div>
          </div>
        </main>
      </>
    )
  }, [
    MutationLogin?.isLoading,
    clearErrors,
    errors,
    handleSubmit,
    onChangePhoneNumber,
    onSubmitFormData,
    phoneCode,
    phoneNumber,
    register,
    router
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
        <COMPONENT.Container className='flex flex-col my-8 space-y-6'>
          <COMPONENT.BaseContainer>
            {RenderMain}
            {/* <COMPONENT.Footer /> */}
          </COMPONENT.BaseContainer>
        </COMPONENT.Container>
      </main>
    </>
  )
}
