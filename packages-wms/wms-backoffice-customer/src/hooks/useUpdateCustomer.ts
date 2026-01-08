import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateCustomer } from '../types'

type IProps = {
  customerId: string
}

const useUpdateCustomer = (props: IProps) => {
  const { customerId } = props

  const data = useMutation(async (payload: IPropsUpdateCustomer) => {
    return await services.customerOnrequestUpdate(payload, customerId)
  })
  return data
}

export default useUpdateCustomer
