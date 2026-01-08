import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useUpdatePosNotification = () => {
  const data = useMutation(async (payload: any) => {
    console.log('payload', payload)

    return await services.onUpdatePosNotificationById(payload)
  })
  return data
}

export default useUpdatePosNotification
