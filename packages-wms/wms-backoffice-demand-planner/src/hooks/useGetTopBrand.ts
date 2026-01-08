import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResTopBrand } from '../types'

interface IProps {
  id: string
}

const useGetTopBrand = (props: IProps) => {
  const { id } = props

  const data = useQuery<IApiResTopBrand>(
    ['demand-planner-fc-top-brand', id],
    async () => {
      const { data: axiosData } = await services.getTopFiveBrand(id)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetTopBrand
