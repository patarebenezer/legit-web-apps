import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetOutletByPaymentMethod = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onGetOutletByPaymentMethod(payload)
  })
  return data
}

export default useGetOutletByPaymentMethod
