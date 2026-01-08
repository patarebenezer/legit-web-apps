import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsCompany, IListResponseCompany } from 'src/types'

const useGetCompany = (props: IListParamsCompany) => {
  const { page, pageSize, idOdooCompany, code, name } = props

  const data = useQuery<IListResponseCompany>(
    ['dataTableCompany', page, pageSize, idOdooCompany, code, name],
    async () => {
      const filter = {
        idOdooCompany: idOdooCompany,
        code: code,
        name: name
      }
      const { data: axiosData } = await services.getDataCompany(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetCompany
