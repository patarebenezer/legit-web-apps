export interface IPayloadOtpRequest {
  type: string
  payload: {
    phoneNumber: string
    captcha: string
  }
}
export interface IPayloadVerifyOtpRequest {
  type: string
  payload: {
    phoneNumber: string
    captcha: string
    otp: string
  }
}
