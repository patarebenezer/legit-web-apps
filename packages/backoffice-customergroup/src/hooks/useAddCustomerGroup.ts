import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddCustomerGroup } from '../types'

const useAddCustomerGroup = () => {
  const data = useMutation(async (payload: IPropsAddCustomerGroup) => {
    return await services.customerGroupOnrequestAdd(payload)
  })
  return data
}

export default useAddCustomerGroup
