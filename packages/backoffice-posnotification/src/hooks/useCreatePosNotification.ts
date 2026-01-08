import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useCreatePosNotification = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onCreatePosNotification(payload)
  })
  return data
}

export default useCreatePosNotification
