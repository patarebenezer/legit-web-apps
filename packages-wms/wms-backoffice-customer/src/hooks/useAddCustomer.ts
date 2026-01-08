import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddCustomer } from '../types'

const useAddCustomer = () => {
  const data = useMutation(async (payload: IPropsAddCustomer) => {
    return await services.customerOnrequestAdd(payload)
  })
  return data
}

export default useAddCustomer
