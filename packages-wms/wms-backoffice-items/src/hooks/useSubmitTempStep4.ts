import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IProductTempSubmitStep4 } from '../types'

const useSubmitTempStep4 = () => {
  const data = useMutation(async (payload: IProductTempSubmitStep4) => {
    const tempUID = payload.masterProductTempId
    return await services.itemsTempSubmitStep4(tempUID, payload.payload)
  })
  return data
}

export default useSubmitTempStep4
