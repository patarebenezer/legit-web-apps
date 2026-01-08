export interface IPayloadVerifyNumberOnRequest {
  type: string
  payload: {
    phoneNumber: string
    captcha: string
  }
}
