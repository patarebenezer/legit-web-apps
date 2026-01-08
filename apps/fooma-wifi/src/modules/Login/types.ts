import { Dispatch, SetStateAction } from 'react'
export interface IPropsLogin {
  phoneNumber: string
  username: string
  ip: string | null | undefined
  password: string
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
