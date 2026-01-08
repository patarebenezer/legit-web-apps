import { useQuery } from '@tanstack/react-query'
import { IPropsDetailTasks } from 'src/types'
import * as services from '../service/index'

const useGetDetailTasks = (props: IPropsDetailTasks) => {
  const { tasksId } = props

  const data = useQuery(
    ['tasks-detail', tasksId],
    async () => {
      return await services.tasksOnRequestDetail({ tasksId })
    },
    {
      enabled: Boolean(tasksId)
    }
  )
  return data
}

export default useGetDetailTasks
