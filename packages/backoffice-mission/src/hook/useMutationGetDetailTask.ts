import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useMutationGetDetailTask = () => {
  const data = useMutation(async (params: { tasksId: string }) => {
    return await services.tasksOnRequestDetail(params)
  })
  return data
}

export default useMutationGetDetailTask
