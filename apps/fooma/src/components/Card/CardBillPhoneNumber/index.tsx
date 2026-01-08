import { useState, useEffect } from 'react'
import * as COMPONENT from '@components/index'
import Image from 'next/image'
import * as SVG from '@configs/Svgs'
import * as MUI from '@mui/material'
import { CoreHookMenu } from '@fooma/menu'
import CustomModal from './CustomModal'
import { CoreUtilsCookies } from '@fooma/utils'

type OrderList = {
  phoneNumbers: any
  setPhoneNumbers: any
  setSyncSilentRegist: any
}

const CardBillPhoneNumber: React.FC<OrderList> = ({ phoneNumbers, setPhoneNumbers, setSyncSilentRegist }) => {
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()

  useEffect(() => {
    if (phoneNumbers) {
      setPhoneNumbers(phoneCode + phoneNumber)
      setSyncSilentRegist(false)
      CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'false')
    }
  }, [phoneCode, phoneNumber, phoneNumbers, setPhoneNumbers, setSyncSilentRegist])

  const onChangePhoneNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9\b]+$/
    const inputValue = e.target.value
    const cleanedPhoneNumber = inputValue.startsWith('0') ? inputValue.slice(1) : inputValue
    if (inputValue === '' || regex.test(inputValue)) {
      setPhoneNumber(cleanedPhoneNumber)
      localStorage.setItem('fooma_resto_phone_number', phoneCode + cleanedPhoneNumber)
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

  return (
    <>
      <CustomModal.CountryCodes
        open={isCountryCodesVisible}
        onChange={setPhoneCode}
        data={dataCountryCodes}
        onClose={() => setIsCountryCodesVisible(false)}
        value={phoneCode}
      />
      <COMPONENT.CardContainer>
        <div className='flex items-center justify-between p-3'>
          <div className='flex justify-between gap-4 py-2'>
            <div className='flex-none h-full flex items-center'>
              <Image src={SVG.Coins} alt='coins' width={56} height={56} />
            </div>
            <COMPONENT.TextM variant='white/100' type='regular'>
              Please input your phone number and claim your fooma coins after transaction
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='px-3 py-3'>
          <div className='flex w-full overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50 mb-8'>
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
        </div>
      </COMPONENT.CardContainer>
    </>
  )
}

export default CardBillPhoneNumber
