import { useMutation } from '@tanstack/react-query'
import { IPayloadGetSyncOrder } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useSyncOrder = () => {
  const data = useMutation(['post-sync-order'], (payload: IPayloadGetSyncOrder) => {
    return services.getSyncOrder(payload)
  })
  return data
}

export default useSyncOrder
