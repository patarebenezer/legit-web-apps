import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateListBufferTimeRequest } from 'src/types'

const useUpdateListBufferTime = () => {
  const data = useMutation(async (payload: IPropsUpdateListBufferTimeRequest) => {
    return await services.updateListBufferTime(payload)
  })
  return data
}

export default useUpdateListBufferTime
