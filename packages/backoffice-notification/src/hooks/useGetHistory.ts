import { useQuery } from '@tanstack/react-query'
import { IPropsDetailNotificationID } from 'src/types'
import * as services from '../service/index'

const useGetHistory = (props: IPropsDetailNotificationID) => {
  const { notificationId } = props

  const data = useQuery(['history-notification', notificationId], async () => {
    return await services.notificationOnRequestHistory({ notificationId })
  })
  return data
}

export default useGetHistory
