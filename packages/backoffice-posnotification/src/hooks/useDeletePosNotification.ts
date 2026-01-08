import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeletePosNotification = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onDeletePosNotification(payload)
  })
  return data
}

export default useDeletePosNotification
