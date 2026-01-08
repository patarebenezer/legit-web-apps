import { useMutation } from '@tanstack/react-query'
import { IPayloadGetListPayment } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetListPayment = () => {
  const data: any = useMutation(['get-list-payment'], (props: IPayloadGetListPayment) => {
    return services.getListPayment(props)
  })

  return data
}

export default useGetListPayment
