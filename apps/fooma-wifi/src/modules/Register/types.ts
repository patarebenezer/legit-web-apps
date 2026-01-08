import { Dispatch, SetStateAction } from 'react'

export interface IPropsRegister {
  phoneNumber: string
  name: string
  email: string
  dateOfBirth: string
  source: string
  otp: string
  ip: string | null | undefined
  deviceId: string
  captcha: string
}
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
