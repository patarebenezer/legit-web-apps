import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsUom, IListResponseUom } from 'src/types'

const useGetUom = (props: IListParamsUom) => {
  const { page, pageSize, idOdoo, name, active } = props

  const data = useQuery<IListResponseUom>(
    ['dataTableUom', page, pageSize, idOdoo, name, active],
    async () => {
      const filter = {
        idOdoo: idOdoo,
        name: name,
        active: active
      }
      const { data: axiosData } = await services.getDataUom(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetUom
