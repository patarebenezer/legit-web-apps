export interface IParamsLogin {
  captcha: string
  phoneNumber: string
  ip: string | null | undefined
}

export interface IParamsOTP {
  captcha: string
  phoneNumber: string | null | undefined
  ip: string | null | undefined
  deviceId: string | null | undefined
  verificationMethod: string | null | undefined
}

export interface IParamsRegister {
  captcha: string
  fullname: string | null | undefined
  email: string | null | undefined
  dateOfBirth: string
  ip: string | null | undefined
  source: string
  phoneNumber: string | null | undefined
  deviceId: string | null | undefined
  otp: string
}

export interface IParamsCheckedRegister {
  captcha: string
  phoneNumber: string
  ip: string | null | undefined
  source: string
}
