import { useMutation } from '@tanstack/react-query'
import { IPropsDetailTasks } from 'src/types'
import * as services from '../service/index'

const useDeleteTasks = () => {
  const data = useMutation(async (payload: IPropsDetailTasks) => {
    return await services.tasksOnrequestDelete(payload)
  })
  return data
}

export default useDeleteTasks
