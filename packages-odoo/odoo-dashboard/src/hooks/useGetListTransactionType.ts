import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { useAppSelector } from 'odoo/src/hooks/useStore'
import { baseParams, baseResponseType } from 'src/types'

const useGetListTransactionType = (props: baseParams) => {
  const authRedux = useAppSelector(state => state.auth?.data)
  const { dateFrom, dateTo, isFetch } = props

  const data = useQuery<baseResponseType>(
    ['listType', dateFrom, dateTo, isFetch],
    async () => {
      const token = authRedux?.access_token
      const filter = {
        dateFrom: dateFrom,
        dateTo: dateTo
      }

      if (isFetch) {
        const { data: axiosData } = await services.getListDashboardType(token, filter)
        return axiosData
      } else {
        return {
          data1: [],
          data2: []
        }
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetListTransactionType
