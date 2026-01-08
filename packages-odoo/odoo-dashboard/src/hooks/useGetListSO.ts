import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { useAppSelector } from 'odoo/src/hooks/useStore'
import { baseParams, baseResponseType } from 'src/types'

const useGetListSO = (props: baseParams) => {
  const { dateFrom, dateTo, isFetch } = props
  const authRedux = useAppSelector(state => state.auth?.data)

  const data = useQuery<baseResponseType>(
    ['listSO', dateFrom, dateTo, isFetch],
    async () => {
      const token = authRedux?.access_token
      const filter = {
        dateFrom: dateFrom,
        dateTo: dateTo
      }
      if (isFetch) {
        const { data: axiosData } = await services.getListDashboardSO(token, filter)
        return axiosData
      } else {
        return {
          data1: []
        }
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetListSO
