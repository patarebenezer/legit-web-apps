import { useState, useEffect } from 'react'
import * as COMPONENT from '@components/index'
import Image from 'next/image'
import * as SVG from '@configs/Svgs'
import { CoreHookMenu } from '@fooma/menu'
import CustomModal from './CustomModal'
import clsx from 'classnames'

type OrderList = {
  phoneNumbers: any
  transId: string
  companyCode: string
  branchCode: string
  setSyncSilentRegist: any
}

const CardPhoneNumber: React.FC<OrderList> = ({
  phoneNumbers,
  transId,
  companyCode,
  branchCode,
  setSyncSilentRegist
}) => {
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const closePaymentModal = () => setShowPaymentModal(false)
  const MutationAppleMember = CoreHookMenu.useApplyMember()

  const onChangePhoneNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9\b]+$/
    const inputValue = e.target.value
    const cleanedPhoneNumber = inputValue.startsWith('0') ? inputValue.slice(1) : inputValue
    if (inputValue === '' || regex.test(inputValue)) {
      setPhoneNumber(cleanedPhoneNumber)
      localStorage.setItem('fooma_resto_phone_number', phoneCode + cleanedPhoneNumber)
      setSyncSilentRegist(false)
    }
  }
  useEffect(() => {
    if (phoneNumbers) {
      const cleanedPhoneNumber = phoneNumbers.replace(/\++/g, '+')
      setPhoneCode(cleanedPhoneNumber?.slice(0, 3))
      setPhoneNumber(cleanedPhoneNumber?.slice(3))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function formatPhoneNumber(phoneCode: string, phoneNumber: string) {
    let formattedPhoneNumber = `${phoneCode} ${phoneNumber}`

    if (phoneNumber.length === 9) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')}`
    } else if (phoneNumber.length === 10) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{4})(\d{3})/, '$1 $2 $3')}`
    } else if (phoneNumber.length === 11) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}`
    } else if (phoneNumber.length > 5 && phoneNumber.length < 9) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}`
    }

    return formattedPhoneNumber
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
      <CustomModal.ShowPayment
        openCountryCodes={() => setIsCountryCodesVisible(true)}
        open={showPaymentModal}
        onClose={closePaymentModal}
        selectedPayment={''}
        onChangePhoneNumber={onChangePhoneNumber}
        disabledPay={!phoneNumber}
        pay={() => {
          setShowPaymentModal(false)
          const cleanedPhoneNumber = phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
          localStorage.setItem('fooma_resto_phone_number', phoneCode + cleanedPhoneNumber)
          MutationAppleMember.mutate({
            transId: transId,
            phoneNumber: phoneCode + cleanedPhoneNumber,
            companyCode: companyCode,
            outletCode: branchCode
          })
        }}
        phoneCode={phoneCode}
        phoneNumber={phoneNumber}
        loading={false}
      >
        <CustomModal.CountryCodes
          open={isCountryCodesVisible}
          onChange={setPhoneCode}
          data={dataCountryCodes}
          onClose={() => setIsCountryCodesVisible(false)}
          value={phoneCode}
        />
      </CustomModal.ShowPayment>
      <COMPONENT.CardContainer
        onClick={() => setShowPaymentModal(true)}
        className={clsx(phoneNumber.length < 6 && 'bg-[#F9A307]/10 border border-dandelion-400')}
      >
        <div className='flex items-center justify-between p-5'>
          <div className='flex items-center space-x-4'>
            <div className='relative grid flex-none w-12 place-items-center'>
              <Image src={SVG.FoomaWhite} alt='' width={48} height={48} />
            </div>
            <div>
              {phoneNumber.length < 6 ? (
                <>
                  <COMPONENT.TextL variant='white/80' type='medium'>
                    Fooma member
                  </COMPONENT.TextL>
                  <COMPONENT.TextM variant='white/50' type='regular'>
                    Tap to input phone number...
                  </COMPONENT.TextM>
                </>
              ) : (
                <>
                  <COMPONENT.TextL variant='white/80' type='medium'>
                    Fooma member
                  </COMPONENT.TextL>
                  <COMPONENT.TextM variant='white/50' type='regular'>
                    {formatPhoneNumber(phoneCode, phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber)}
                  </COMPONENT.TextM>
                </>
              )}
            </div>
          </div>
          <Image src={SVG.WriteIcon} alt='' width={24} height={24} />
        </div>
      </COMPONENT.CardContainer>
    </>
  )
}

export default CardPhoneNumber
