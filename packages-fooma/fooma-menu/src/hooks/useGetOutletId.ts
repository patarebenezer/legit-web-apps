import { useQuery } from '@tanstack/react-query'
import { IPayloadGetOutletId } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetOutletId = (props: IPayloadGetOutletId) => {
  const data: any = useQuery(
    ['get-outletid'],
    () => {
      return services.getOutletId(props)
    },
    { enabled: props.outletCode !== '-99' }
  )

  return data
}

export default useGetOutletId
