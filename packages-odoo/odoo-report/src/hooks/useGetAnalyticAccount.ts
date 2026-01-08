import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { queryParamsAnalyticAccount, IListResponseAnalyticAccount } from 'src/types'

const useGetAnalyticAccount = (props: queryParamsAnalyticAccount) => {
  const { page, pageSize, code, idOdooAnalyticAccount, name, sitesCode, planName } = props

  const data = useQuery<IListResponseAnalyticAccount>(
    ['dataTableAnalyticAccount', page, pageSize, idOdooAnalyticAccount, code, name, sitesCode, planName],
    async () => {
      const filter = {
        page: page,
        pageSize: pageSize,
        idOdooAnalyticAccount: idOdooAnalyticAccount,
        code: code,
        name: name,
        sitesCode: sitesCode,
        planName: planName
      }
      const { data: axiosData } = await services.getDataAnalyticAccount(filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetAnalyticAccount
