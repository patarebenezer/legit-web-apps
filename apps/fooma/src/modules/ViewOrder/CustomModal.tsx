import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { useState } from 'react'

import Modal from '@mui/material/Modal'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'

import { MAP_PAYMENTS_ICON } from './constant'
import { PropsCountryCode, PropsCountryCodes, PropsPaymentList, PropsShowPayment } from './types'

const CountryCodes = ({ value, onChange, open, onClose, data }: PropsCountryCodes) => {
  const [searchValue, setSearchValue] = useState('')

  const getData = () => {
    const searchLowerCase = searchValue.toLowerCase()
    return data?.filter((c: PropsCountryCode) => {
      const nameLower = c.name.toLowerCase()
      const codeLower = c.code.toLowerCase()
      return nameLower.includes(searchLowerCase) || codeLower.includes(searchLowerCase)
    })
  }

  const handleClose = () => {
    onClose()
    setSearchValue('')
  }

  return (
    <Modal open={open} onClose={handleClose} sx={{ height: '100vh', overflowY: 'scroll' }}>
      <COMPONENT.BaseContainer className='bg-scaffold-100'>
        <COMPONENT.PageHeader onBack={handleClose} className='bg-inherit'>
          <div className='mx-auto'>
            <COMPONENT.TextL variant='white/100' type='bold'>
              Country Code
            </COMPONENT.TextL>
          </div>
          <Image src={SVG.ChevronRight} alt='' width={24} height={24} className='invisible' />
        </COMPONENT.PageHeader>
        <div className='px-5 py-2'>
          <TextField
            focused={false}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <Image src={SVG.Search} alt='search-icon' />
                </InputAdornment>
              )
            }}
            fullWidth
            className='bg-white-12 rounded-full focus:outline-none focus:ring-0'
            placeholder='Search country phone number'
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            sx={{
              input: { color: 'white' },
              label: { color: 'white' }
            }}
          />
        </div>
        <div className='p-5'>
          {getData().map((item: PropsCountryCode) => (
            <div
              className='flex space-x-4 items-center w-full border-b border-white-12 py-2'
              onClick={() => {
                onChange(item.code)
                handleClose()
              }}
            >
              <Image src={`data:image/png;base64,${item.flag}`} alt={item.name} width={32} height={32} />

              <COMPONENT.TextL variant='white/80' type='medium' className='grow'>
                {`${item.name} ${item.code}`}
              </COMPONENT.TextL>
              <Image
                className='justify-self-end rounded-sm'
                src={item.code === value ? SVG.ActiveRadio : SVG.DeactiveRadio}
                alt='radio-button'
                width={32}
                height={32}
              />
            </div>
          ))}
        </div>
      </COMPONENT.BaseContainer>
    </Modal>
  )
}

const ShowPayment = ({
  open,
  onClose,
  children,
  selectedPayment,
  openCountryCodes,
  phoneCode,
  phoneNumber,
  onChangePhoneNumber,
  disabledPay,
  pay,
  loading = false
}: PropsShowPayment) => {
  return (
    <Modal open={open} onClose={onClose}>
      <div
        className='absolute bottom-0 left-0 right-0 w-full px-5 py-6 flex flex-col max-w-md mx-auto bg-scaffold-100'
        style={{
          borderRadius: '24px 24px 0px 0px',
          height: '45vh',
          maxHeight: '400px'
        }}
      >
        {children}
        <div
          className='justify-self-center self-center'
          style={{
            width: '44px',
            height: '0px',
            border: '6px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '6px'
          }}
        />
        <div className='flex space-x-2 mt-4'>
          <Image src={selectedPayment.src} alt={selectedPayment.value!} />
          <COMPONENT.TextLL variant='white/100' type='bold'>
            {selectedPayment.value}
          </COMPONENT.TextLL>
        </div>
        <div className='mt-2'>
          <COMPONENT.TextM type='regular' variant='white/50'>
            Enter {selectedPayment.value} account phone number
          </COMPONENT.TextM>
        </div>
        <div className='w-full flex mt-5 bg-white-5 border-b border-white-50 rounded-t-lg overflow-hidden'>
          <div
            onClick={openCountryCodes}
            className='w-max h-auto bg-white-12 px-2 text-white-100 flex items-center justify-center space-x-1'
          >
            <span>{phoneCode}</span>
            <div className='flex-none w-6 h-6 rotate-90'>
              <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
            </div>
          </div>
          <div className='h-auto grow text-white-100 flex items-center justify-center space-x-1'>
            <TextField
              id='filled-basic'
              type='text'
              label='Phone Number'
              onChange={onChangePhoneNumber}
              variant='filled'
              value={phoneNumber}
              InputProps={{
                disableUnderline: true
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
        <div className='mt-auto'>
          <COMPONENT.Button
            loading={loading}
            iscentered='true'
            disabled={disabledPay || loading}
            onClick={pay}
            size='base'
            variant='primary'
            label='Next'
            righticon={<Image src={SVG.ChevronRight} alt='' width={24} height={24} />}
          />
        </div>
      </div>
    </Modal>
  )
}

const PaymentList = ({
  open,
  closePaymentList,
  onSelectPayment,
  selectedPayment,
  totalOnlinePayment,
  payments = []
}: PropsPaymentList) => {
  return (
    <Modal open={open}>
      <COMPONENT.BaseContainer className='bg-scaffold-100'>
        <COMPONENT.PageHeader onBack={closePaymentList} className='bg-inherit'>
          <div className='w-full text-center'>
            <COMPONENT.TextL variant='white/100' type='bold'>
              Select Payment
            </COMPONENT.TextL>
          </div>
          <div className='flex-none w-6 h-6 rotate-180 invisible'>
            <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
          </div>
        </COMPONENT.PageHeader>
        <div className='p-5'>
          <div>
            <COMPONENT.TextLL variant='white/80' type='medium'>
              Cashier Payment
            </COMPONENT.TextLL>
          </div>
          <COMPONENT.CardContainer className='mt-4 overflow-hidden'>
            <div className='flex justify-between items-center py-3 px-5'>
              <div
                className='flex space-x-4 items-center w-full'
                onClick={() =>
                  onSelectPayment({ src: SVG.Cashier, externalId: 'pay-at-cashier', value: 'Pay at cashier' })
                }
              >
                <Image src={SVG.Cashier} alt='Gopay' width={32} height={32} />
                <COMPONENT.TextL variant='white/80' type='medium' className='grow'>
                  Pay at cashier
                </COMPONENT.TextL>
                <Image
                  className='justify-self-end'
                  src={selectedPayment.externalId === 'pay-at-cashier' ? SVG.ActiveRadio : SVG.DeactiveRadio}
                  alt='radio-button'
                  width={32}
                  height={32}
                />
              </div>
            </div>
            <div className='flex gap-3 items-center bg-gradient-to-r from-[#FF3452] to-[#FFB27C] py-3 px-4'>
              <div>
                <Image src={SVG.IconInfo} alt='' width={24} height={24} />
              </div>
              <COMPONENT.TextM variant='white/100' type='regular'>
                You have voucher in fooma
              </COMPONENT.TextM>
            </div>
          </COMPONENT.CardContainer>
        </div>
        <div className='px-5'>
          <div>
            <COMPONENT.TextLL variant='white/80' type='medium'>
              Online Payment ({totalOnlinePayment})
            </COMPONENT.TextLL>
          </div>
          {payments
            ?.filter((item: any) => item.externalId !== 'cc88' && item.externalId !== 'creditcard')
            .map((item: any) => (
              <COMPONENT.CardContainer className='flex justify-between py-3 px-5 items-center mt-4' key={item.id}>
                <div
                  className='flex space-x-4 items-center w-full'
                  onClick={() =>
                    onSelectPayment({
                      src: MAP_PAYMENTS_ICON[item.externalId],
                      externalId: item.externalId,
                      value: item.value
                    })
                  }
                >
                  <Image src={MAP_PAYMENTS_ICON[item.externalId]} alt={item.value} width={32} height={32} />
                  <COMPONENT.TextL variant='white/80' type='medium' className='grow'>
                    {item.value}
                  </COMPONENT.TextL>
                  <Image
                    className='justify-self-end'
                    src={selectedPayment.externalId === item.externalId ? SVG.ActiveRadio : SVG.DeactiveRadio}
                    alt={item.value}
                    width={32}
                    height={32}
                  />
                </div>
              </COMPONENT.CardContainer>
            ))}
        </div>
      </COMPONENT.BaseContainer>
    </Modal>
  )
}

type PropsCustomModal = {
  CountryCodes: typeof CountryCodes
  ShowPayment: typeof ShowPayment
  PaymentList: typeof PaymentList
}

const CustomModal = {
  CountryCodes,
  ShowPayment,
  PaymentList
} as PropsCustomModal

export default CustomModal
