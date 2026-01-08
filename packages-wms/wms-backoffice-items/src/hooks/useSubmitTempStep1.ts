import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IProductTempSubmitStep1 } from '../types'

const useSubmitTempStep1 = () => {
  const data = useMutation(async (payload: IProductTempSubmitStep1) => {
    return await services.itemsTempSubmitStep1(payload)
  })
  return data
}

export default useSubmitTempStep1
