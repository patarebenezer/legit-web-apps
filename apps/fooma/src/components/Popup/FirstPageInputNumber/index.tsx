import { useCallback, useEffect, useMemo, useState } from 'react'
import * as COMPONENT from '@components/index'
import * as MUI from '@mui/material'
import * as TYPE from './type'
import Image from 'next/image'
import * as SVG from '@configs/Svgs'
import CustomModal from './CustomModal'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies } from '@fooma/utils'

const Component: React.FC<TYPE.IProps> = ({ actionClose, isOpen, transId, companyCode, branchCode }) => {
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()
  const MutationAppleMember = CoreHookMenu.useApplyMember()
  const [isSyncSilentRegist, setSyncSilentRegist] = useState(false)
  const isSuccessSilent = CoreUtilsCookies.getCookie('isSuccessSilentRegis')
  const retryDelay = 5000 // Delay dalam milidetik sebelum mencoba kembali setelah kegagalan
  const [retryCount, setRetryCount] = useState(0)
  const retryLimit = 10 // Jumlah maksimal percobaan

  const onChangePhoneNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9\b]+$/
    if (e.target.value === '' || regex.test(e.target.value)) {
      setPhoneNumber(e.target.value)
    }
  }

  useEffect(() => {
    SnapshotCountryCodes.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataCountryCodes(response?.data?.data || [])
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const attemptMutation = useCallback(() => {
    if (retryCount < retryLimit) {
      if (isSyncSilentRegist) {
        const cleanedPhoneNumber = phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
        MutationAppleMember.mutate(
          {
            transId: transId,
            phoneNumber: phoneCode + cleanedPhoneNumber,
            companyCode: companyCode,
            outletCode: branchCode
          },
          {
            onSuccess() {
              setSyncSilentRegist(false)
              CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'true')
            },
            onError() {
              CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'false')
              setTimeout(() => {
                setRetryCount(retryCount + 1) // Tambahkan 1 ke retryCount
              }, retryDelay)
            }
          }
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, transId, isSyncSilentRegist, isSuccessSilent, retryCount])

  useEffect(() => {
    if (isSyncSilentRegist) {
      const cleanedPhoneNumber = phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
      MutationAppleMember.mutate(
        {
          transId: transId,
          phoneNumber: phoneCode + cleanedPhoneNumber,
          companyCode: companyCode,
          outletCode: branchCode
        },
        {
          onSuccess() {
            setSyncSilentRegist(false)
            CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'true')
          },
          onError() {
            CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'false')
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, transId, isSyncSilentRegist, isSyncSilentRegist, phoneCode, phoneNumber])

  useEffect(() => {
    if (isSyncSilentRegist && isSuccessSilent !== 'true') {
      attemptMutation()
    }
  }, [isSyncSilentRegist, isSuccessSilent, attemptMutation])

  const renderMain = useMemo(() => {
    return (
      <MUI.Modal open={isOpen}>
        <div
          onClick={() => {
            actionClose()
          }}
          className='w-screen h-screen'
        >
          <div onClick={_e => _e?.stopPropagation()} className='fixed bottom-0 w-full'>
            <CustomModal.CountryCodes
              open={isCountryCodesVisible}
              onChange={setPhoneCode}
              data={dataCountryCodes}
              onClose={() => setIsCountryCodesVisible(false)}
              value={phoneCode}
            />
            <div className='w-full max-w-md h-auto mx-auto px-5 py-8'>
              <div className='w-full h-auto grid grid-cols-1 gap-0 bg-white-5 backdrop-blur-md rounded-3xl mb-2 p-4 overflow-y-auto'>
                <button
                  onClick={() => {
                    actionClose()
                    CoreUtilsCookies.setCookie('isSkipSilentRegistFirst', 'true')
                  }}
                  className='flex justify-end'
                >
                  <div className='flex py-1 px-2 border border-[#F9A307] rounded-3xl'>
                    <COMPONENT.TextS variant='white/100' type='regular'>
                      Skip
                    </COMPONENT.TextS>
                    <div className='flex-none h-full flex items-center'>
                      <Image src={SVG.ChevronRight} alt='chevron-right' width={16} height={16} />
                    </div>
                  </div>
                </button>

                <div className='flex justify-between gap-4 py-2'>
                  <COMPONENT.TextM variant='white/100' type='regular'>
                    Please input your phone number and claim your fooma coins after transaction
                  </COMPONENT.TextM>
                  <div className='flex-none h-full flex items-center'>
                    <Image src={SVG.Coins} alt='coins' width={56} height={56} />
                  </div>
                </div>

                <div className='flex w-full mt-5 overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50 mb-8'>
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
                      onChange={onChangePhoneNumber}
                      variant='filled'
                      value={phoneNumber}
                      type='tel'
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
                      inputProps={{
                        inputMode: 'numeric'
                      }}
                      sx={{
                        width: '100%',
                        input: { color: 'rgba(255, 255, 255, 0.8)' },
                        label: { color: 'rgba(255, 255, 255, 0.5)' },
                        background: { color: 'transparent' }
                      }}
                    />
                  </div>
                </div>
                {phoneNumber.length > 5 && (
                  <>
                    <div className='mt-auto'>
                      <COMPONENT.Button
                        onClick={() => {
                          const cleanedPhoneNumber = phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
                          localStorage.setItem('fooma_resto_phone_number', phoneCode + cleanedPhoneNumber)
                          setSyncSilentRegist(true)
                          actionClose()
                          CoreUtilsCookies.setCookie('isSkipSilentRegistFirst', 'true')
                        }}
                        iscentered='true'
                        size='base'
                        variant='primary'
                        label='Next'
                        righticon={<Image src={SVG.ChevronRight} alt='' width={20} height={20} />}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </MUI.Modal>
    )
  }, [actionClose, dataCountryCodes, isCountryCodesVisible, isOpen, phoneCode, phoneNumber])

  return renderMain
}

export default Component
