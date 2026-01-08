import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListTaskForOutletByIdParams } from 'src/types'
import { isEmpty } from 'lodash'

const useGetListTaskForOutletByTaskId = (props: GetListTaskForOutletByIdParams) => {
  const data = useQuery(
    ['list-taskforoutlet-by-task', props],
    () => {
      return services.getListTaskForOutletById(props)
    },
    {
      refetchOnWindowFocus: false,
      enabled: !isEmpty(props.TaskId)
    }
  )
  return data
}

export default useGetListTaskForOutletByTaskId
