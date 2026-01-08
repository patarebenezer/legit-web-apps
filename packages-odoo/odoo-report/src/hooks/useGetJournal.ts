import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { queryParamsJournal, IListResponseJournal } from 'src/types'

const useGetAnalyticAccount = (props: queryParamsJournal) => {
  const { page, pageSize, idOdooAccountJournal, code, name, sitesCode, type } = props

  const data = useQuery<IListResponseJournal>(
    ['dataTableJournal', page, pageSize, idOdooAccountJournal, code, name, type, sitesCode],
    async () => {
      const filter = {
        page: page,
        pageSize: pageSize,
        idOdooAccountJournal: idOdooAccountJournal,
        code: code,
        name: name,
        type: type,
        sitesCode: sitesCode
      }
      const { data: axiosData } = await services.getDataJournal(filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetAnalyticAccount
