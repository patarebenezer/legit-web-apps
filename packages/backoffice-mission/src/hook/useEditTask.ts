import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDetailTasks, IPropsTask } from '../types'

const useEditTasks = (props: IPropsDetailTasks) => {
  const { tasksId } = props

  const data = useMutation(async (payload: IPropsTask) => {
    return await services.tasksOnrequestUpdate(payload, tasksId)
  })
  return data
}

export default useEditTasks
