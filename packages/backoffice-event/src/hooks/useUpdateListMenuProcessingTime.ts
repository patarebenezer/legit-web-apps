import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateListMenuProcessingTimeRequest } from 'src/types'

const useUpdateListMenuProcessingTime = () => {
  const data = useMutation(async (payload: IPropsUpdateListMenuProcessingTimeRequest) => {
    return await services.updateListMenuProcessingTime(payload)
  })
  return data
}

export default useUpdateListMenuProcessingTime
