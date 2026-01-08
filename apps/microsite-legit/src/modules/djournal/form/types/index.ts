export interface IPayloadRegister {
  type: string
  payload: {
    phoneNumber: string
    fullname: string
    email: string
    dateOfBirth: string
    tokenX: string
    captcha: string
    status: string
    partnerName: string
  }
}
