export interface IPropsRegister {
  captcha: string
  phoneNumber: string | null
  deviceId: string | null
  fullname: string
  ip: string | null | undefined
  email: string
  dateOfBirth: string
  source: string
  otp: string
}

export type IPropsAlert = {
  isOpen: boolean
  status: 'success' | 'info' | 'warning' | 'error'
  message: string
}
