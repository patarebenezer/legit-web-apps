import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailManualTrigger = (props: { activityId: string }) => {
  const { activityId } = props
  const data = useQuery(
    ['manual-trigger-detail', activityId],
    async () => {
      return await services.arOnRequestGetDetailManualTrigger(activityId)
    },
    {
      enabled: Boolean(activityId)
    }
  )
  return data
}

export default useGetDetailManualTrigger
