import { Dispatch, SetStateAction, ReactNode, ChangeEvent } from 'react'

import { StaticImageData } from 'next/image'

export type PropsCountryCode = {
  name: string
  code: string
  flag: string
}

export type PropsCountryCodes = {
  value: string
  open: boolean
  onChange: Dispatch<SetStateAction<string>>
  onClose: () => void
  data: PropsCountryCode[]
}

export type PropsShowPayment = {
  children: ReactNode
  onClose: Dispatch<SetStateAction<boolean>>
  open: boolean
  selectedPayment: any
  openCountryCodes: any
  phoneCode: string
  phoneNumber: string
  onChangePhoneNumber: (e: ChangeEvent<HTMLInputElement>) => void
  disabledPay: boolean
  pay: () => void
  loading?: boolean
}

export type PaymentProps = {
  externalId: null | string
  src: StaticImageData | string
  value: string
}

export type PropsPaymentList = {
  open: boolean
  closePaymentList: any
  onSelectPayment: (payment: PaymentProps) => void
  selectedPayment: PaymentProps
  totalOnlinePayment: any
  payments: any[]
}
