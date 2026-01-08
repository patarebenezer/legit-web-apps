import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IProductTempSubmitStep2 } from '../types'

const useSubmitTempStep2 = () => {
  const data = useMutation(async (payload: IProductTempSubmitStep2) => {
    const tempUID = payload.masterProductTempId
    const data: any = {
      productLevelOneList: payload.productLevelOneList
    }
    return await services.itemsTempSubmitStep2(tempUID, data)
  })
  return data
}

export default useSubmitTempStep2
