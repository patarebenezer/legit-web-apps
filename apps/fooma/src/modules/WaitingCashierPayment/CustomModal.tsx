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
            className='rounded-full bg-white-12 focus:outline-none focus:ring-0'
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
              className='flex items-center w-full py-2 space-x-4 border-b border-white-12'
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
                className='rounded-sm justify-self-end'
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
        className='absolute bottom-0 left-0 right-0 flex flex-col w-full max-w-md px-5 py-6 mx-auto bg-scaffold-100'
        style={{
          borderRadius: '24px 24px 0px 0px',
          height: '45vh',
          maxHeight: '400px'
        }}
      >
        {children}
        <div
          className='self-center justify-self-center'
          style={{
            width: '44px',
            height: '0px',
            border: '6px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '6px'
          }}
        />
        <div className='flex mt-4 space-x-2'>
          <COMPONENT.TextLL variant='white/100' type='bold'>
            {selectedPayment.value}
          </COMPONENT.TextLL>
        </div>

        <div className='flex w-full mt-5 overflow-hidden border-b rounded-t-lg bg-white-5 border-white-50'>
          <div
            onClick={openCountryCodes}
            className='flex items-center justify-center h-auto px-2 space-x-1 w-max bg-white-12 text-white-100'
          >
            <span>{phoneCode}</span>
            <div className='flex-none w-6 h-6 rotate-90'>
              <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
            </div>
          </div>
          <div className='flex items-center justify-center h-auto space-x-1 grow text-white-100'>
            <TextField
              id='filled-basic'
              label='Phone Number'
              onChange={onChangePhoneNumber}
              variant='filled'
              value={phoneNumber}
              type='tel'
              InputProps={{
                disableUnderline: true,
                inputMode: 'numeric'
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
        <div className='mt-auto'>
          <COMPONENT.Button
            loading={loading}
            iscentered='true'
            disabled={disabledPay || loading}
            onClick={pay}
            size='base'
            variant='primary'
            label='Next'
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
          <div className='flex-none invisible w-6 h-6 rotate-180'>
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
            <div className='flex items-center justify-between px-5 py-3'>
              <div
                className='flex items-center w-full space-x-4'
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
              <COMPONENT.CardContainer className='flex items-center justify-between px-5 py-3 mt-4' key={item.id}>
                <div
                  className='flex items-center w-full space-x-4'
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

const NotCompletedPayment = ({ open, onClose }: any) => {
  const handleClose = () => {
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} sx={{ height: '100vh', overflowY: 'scroll' }}>
      <COMPONENT.BaseContainer className='flex items-center justify-center bg-scaffold-100'>
        <COMPONENT.CardContainer className='w-[311px] h-[208]'>
          <div className='px-10 py-5'>
            <div className='px-2 py-3 text-center'>
              <COMPONENT.TextL variant='white/100' type='medium' className='text-l'>
                You have not completed the payment
              </COMPONENT.TextL>
            </div>
            <div className='py-2 text-center'>
              <COMPONENT.TextS variant='white/50' type='medium'>
                Please go to cashier to complete your payment.
              </COMPONENT.TextS>
            </div>
            <div className='py-2 text-center'>
              <button onClick={onClose}>
                <COMPONENT.TextM variant='scl-green/100' type='medium'>
                  OK
                </COMPONENT.TextM>
              </button>
            </div>
          </div>
        </COMPONENT.CardContainer>
      </COMPONENT.BaseContainer>
    </Modal>
  )
}

const ResponseTimeout = ({ open, onClose, onRetry }: any) => {
  const handleClose = () => {
    onClose()
  }
  const handleRetry = () => {
    onRetry()
  }

  return (
    <Modal open={open} onClose={handleClose} sx={{ height: '100vh', overflowY: 'scroll' }}>
      <COMPONENT.BaseContainer className='bg-scaffold-100'>
        <div className='flex flex-col space-y-5 px-5 py-6'>
          <div className='flex flex-col space-y-12 items-center text-center mt-12 grow'>
            <div className='flex flex-col space-y-4 items-center'>
              <Image alt='payment-cashier' src={SVG.RequestTimeOut} />
              <div className='text-center'>
                <COMPONENT.TextLL variant='white/100' type='medium'>
                  Oops! response time out
                </COMPONENT.TextLL>
              </div>
              <div className='space-y-1 text-center'>
                <COMPONENT.TextL variant='white/100' type='regular'>
                  Your connection or the server has been slowly response. You can hit try again button or you can call
                  our outlet staff
                </COMPONENT.TextL>
              </div>
              <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 via-[#060D2C]/100 to-[#060D2C]/0 py-6'>
                <div className='px-5' role='button' onClick={handleRetry}>
                  <COMPONENT.Button iscentered='true' variant='primary' size='base' label='Try Again' />
                </div>
                <div className='mt-5 px-5' role='button' onClick={handleClose}>
                  <COMPONENT.Button iscentered='true' variant='ghost' size='base' label='Back' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </COMPONENT.BaseContainer>
    </Modal>
  )
}

type PropsCustomModal = {
  CountryCodes: typeof CountryCodes
  ShowPayment: typeof ShowPayment
  PaymentList: typeof PaymentList
  NotCompletedPayment: typeof NotCompletedPayment
  ResponseTimeout: typeof ResponseTimeout
}

const CustomModal = {
  CountryCodes,
  ShowPayment,
  PaymentList,
  NotCompletedPayment,
  ResponseTimeout
} as PropsCustomModal

export default CustomModal
