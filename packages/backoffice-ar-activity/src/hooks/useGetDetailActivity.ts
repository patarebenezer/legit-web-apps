import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailActivity = (props: { activityId: string }) => {
  const { activityId } = props
  const data = useQuery(
    ['activity-detail', activityId],
    async () => {
      return await services.arOnRequestGetDetail(activityId)
    },
    {
      enabled: Boolean(activityId)
    }
  )
  return data
}

export default useGetDetailActivity
