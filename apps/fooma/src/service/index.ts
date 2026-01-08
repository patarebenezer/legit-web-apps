import { CoreUtilsHttpClient } from '@fooma/utils'
import { IPayloadCreateSession, IPayloadGetListDineInVariant } from '../types'

export const requestCreateSession = (params: IPayloadCreateSession) => {
  return CoreUtilsHttpClient.postData(`order/session`, {
    deviceId: params.deviceId
  })
}

export const getDetailProductWithVariant = (params: IPayloadGetListDineInVariant) => {
  return CoreUtilsHttpClient.getData(`core/product/${params.productId}/variant`, {
    ...params
  })
}
