import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

type IProps = {
  memberCode: string | null
}

const usePostGuestCustomerResponse = (props: IProps) => {
  const data = useMutation(['post-guest-customer-response'], (params: ServiceType.IParamsGetCustomerResponse) => {
    return services.postGuestCustomerResponse(params, props?.memberCode)
  })
  return data
}

export default usePostGuestCustomerResponse
