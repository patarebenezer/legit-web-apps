export interface IPropsOTP {
  verificationMethod: string
  ip: string | null | undefined
}

export type IPropsAlert = {
  isOpen: boolean
  status: 'success' | 'info' | 'warning' | 'error'
  message: string
}
