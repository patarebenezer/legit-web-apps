import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsSchedulerGet, IListResponseScheduler } from 'src/types'

const useScheduleGetList = (props: IListParamsSchedulerGet) => {
  const { page, pageSize, method, active } = props

  const data = useQuery<IListResponseScheduler>(
    ['getSchedule', page, pageSize, method, active],
    async () => {
      const filter = {
        method: method,
        active: active
      }
      const { data: axiosData } = await services.getSchedule(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useScheduleGetList
