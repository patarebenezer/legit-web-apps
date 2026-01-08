import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResAllBrandFilter } from '../types'

interface IProps {
  id: string
}

const useGetAllBrandFcResult = (props: IProps) => {
  const { id } = props

  const data = useQuery<IApiResAllBrandFilter>(
    ['demand-planner-get-all-brand-in-fc-result', id],
    async () => {
      const { data: axiosData } = await services.getAllBrandFcResult(id)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetAllBrandFcResult
