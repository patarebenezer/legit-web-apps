import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddProductCode } from '../types'

const useAddProductCode = () => {
  const data = useMutation(async (payload: IPropsAddProductCode) => {
    return await services.productCodeOnrequestAdd(payload)
  })
  return data
}

export default useAddProductCode
