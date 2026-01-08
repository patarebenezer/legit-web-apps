import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetailFc } from '../types'

interface IProps {
  id: string
}

const useGetDetailGeneratedFc = (props: IProps) => {
  const { id } = props

  const data = useQuery<IApiResponseDetailFc>(
    ['demand-planner-detail-fc', id],
    async () => {
      const { data: axiosData } = await services.getDetailGeneratedForecast(id)
      return axiosData
    },
    {
      enabled: !!id
    }
  )

  return data
}

export default useGetDetailGeneratedFc
