import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseProcessPercentage } from '../types'

interface IProps {
  id: string
  isInQueue: boolean
}

const useGetPercentageProcess = (props: IProps) => {
  const { id, isInQueue } = props

  const data = useQuery<IApiResponseProcessPercentage>(
    ['demand-planner-process-percentage', id],
    async () => {
      const { data: axiosData } = await services.getPercentageProcess(id)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchInterval: isInQueue ? undefined : 5000,
      refetchIntervalInBackground: !isInQueue
    }
  )
  return data
}

export default useGetPercentageProcess
