import { postData } from '@utils/httpClient'
import { IPayloadAuthOnRequestToken } from '../types'

export const AuthOnRequestTokenServices = (payload: IPayloadAuthOnRequestToken) => {
  return postData('/token', { ...payload.payload })
}
