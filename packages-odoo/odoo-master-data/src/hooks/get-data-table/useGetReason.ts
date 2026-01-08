import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsReason, IListResponseReason } from 'src/types'

const useGetReason = (props: IListParamsReason) => {
  const { page, pageSize, reason, code, coa, active } = props

  const data = useQuery<IListResponseReason>(
    ['dataTableAccount', page, pageSize, reason, code, coa, active],
    async () => {
      const filter = {
        code: code,
        coa: coa,
        reason: reason,
        active: active
      }
      const { data: axiosData } = await services.getDataReason(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetReason
