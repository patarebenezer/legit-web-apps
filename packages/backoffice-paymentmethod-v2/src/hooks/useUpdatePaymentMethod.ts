import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  paymentMethodId: string
}

const useUpdatePaymentMethod = (props: IProps) => {
  const { paymentMethodId } = props
  const data = useMutation(async (payload: any) => {
    return await services.onUpdatePaymentMethod(payload, paymentMethodId)
  })
  return data
}

export default useUpdatePaymentMethod
