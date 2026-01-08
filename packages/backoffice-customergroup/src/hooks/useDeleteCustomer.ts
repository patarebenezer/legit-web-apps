import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteCustomer = () => {
  const data = useMutation(async (payload: any) => {
    return await services.deleteCustomerOnrequestList(payload)
  })
  return data
}

export default useDeleteCustomer
