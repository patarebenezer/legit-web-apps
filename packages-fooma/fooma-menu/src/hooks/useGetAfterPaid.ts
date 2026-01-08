import { useQuery } from '@tanstack/react-query'
import { IPayloadAfterPaid } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetAfterPaid = (props: IPayloadAfterPaid) => {
  const data: any = useQuery(['get-after-paid'], () => {
    return services.afterPaidLifestyle(props?.transId)
  })

  return data
}

export default useGetAfterPaid
