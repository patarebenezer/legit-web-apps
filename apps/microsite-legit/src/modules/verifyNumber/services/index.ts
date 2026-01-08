import { postData } from '@utils/httpClient'
import { IPayloadVerifyNumberOnRequest } from '../types'

export const VerifyNumberOnRequestServices = (payload: IPayloadVerifyNumberOnRequest) => {
  return postData('/check-registered', {
    ...payload.payload
  })
}
