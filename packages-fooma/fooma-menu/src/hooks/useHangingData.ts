import { useMutation } from '@tanstack/react-query'
import { IPayloadHangingData } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useHangingData = () => {
  const data = useMutation(['post-hanging-data'], (payload: IPayloadHangingData) => {
    return services.getHangingData(payload)
  })
  return data
}

export default useHangingData
