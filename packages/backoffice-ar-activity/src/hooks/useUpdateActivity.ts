import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsArActivity } from 'src/types'

const useUpdateActivity = (props: { activityId: string }) => {
  const { activityId } = props
  const data = useMutation(async (payload: IPropsArActivity) => {
    return await services.arOnRequestEditActivity(activityId, payload)
  })
  return data
}

export default useUpdateActivity
