import { useMutation } from '@tanstack/react-query'
import { IPayloadGetStatusTransId } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetStatusTransId = () => {
  const data: any = useMutation(['get-status-trans-id'], (props: IPayloadGetStatusTransId) => {
    return services.getStatusTransId(props)
  })

  return data
}

export default useGetStatusTransId
