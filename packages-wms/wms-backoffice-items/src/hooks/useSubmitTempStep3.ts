import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IProductTempSubmitStep3 } from '../types'

const useSubmitTempStep3 = () => {
  const data = useMutation(async (payload: IProductTempSubmitStep3) => {
    const tempUID = payload.masterProductTempId
    const data: any = {
      productLevelTwoList: payload.productLevelTwoList
    }
    return await services.itemsTempSubmitStep3(tempUID, data)
  })
  return data
}

export default useSubmitTempStep3
