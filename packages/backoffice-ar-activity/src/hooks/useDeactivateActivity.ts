import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeactivateActivity = (props: { activityId: string }) => {
  const { activityId } = props
  const data: any = useMutation(async () => {
    return await services.arOnRequestDeactivateActivity(activityId)
  })
  return data
}

export default useDeactivateActivity
