import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadTempSubmitUpdateStep1 } from '../types'

const useSubmitTempUpdateStep1 = () => {
  const data = useMutation(async (payload: IPayloadTempSubmitUpdateStep1) => {
    return await services.itemsTempSubmitUpdateStep1(payload.masterProductId, payload.payload)
  })
  return data
}

export default useSubmitTempUpdateStep1
