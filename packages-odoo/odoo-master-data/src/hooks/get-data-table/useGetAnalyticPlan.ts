import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsAnalyticPlan, IListResponseAnalyticAccount } from 'src/types'

const useGetAnalyticPlan = (props: IListParamsAnalyticPlan) => {
  const { page, pageSize, name, sitesCode } = props

  const data = useQuery<IListResponseAnalyticAccount>(
    ['dataTableAnalyticPlan', page, pageSize, name, sitesCode],
    async () => {
      const filter = {
        name: name,
        sitesCode: sitesCode
      }
      const { data: axiosData } = await services.getDataAnalyticPlan(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetAnalyticPlan
