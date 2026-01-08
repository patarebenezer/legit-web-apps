import { postData } from '@utils/httpClient'
import { IPayloadRegister } from '../types'

export const RegisterOnRequestServices = (payload: IPayloadRegister) => {
  return postData('/register-member', {
    ...payload.payload
  })
}
