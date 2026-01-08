import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTask } from '../types'

const useAddTask = () => {
  const data = useMutation(async (payload: IPropsTask) => {
    return await services.missionOnRequestAddTask(payload)
  })
  return data
}

export default useAddTask
