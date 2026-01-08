import { postData } from '@utils/httpClient'
import { IPayloadOtpRequest, IPayloadVerifyOtpRequest } from '../types'

export const OnRequestOtpServices = (payload: IPayloadOtpRequest) => {
  return postData('/send-otp', {
    ...payload.payload
  })
}

export const OnRequestVerifyOtpServices = (payload: IPayloadVerifyOtpRequest) => {
  return postData('/verify-otp', {
    ...payload.payload
  })
}
