import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsUom, IListResponseUom } from 'src/types'

const useGetUomCategory = (props: IListParamsUom) => {
  const { page, pageSize, idOdoo, name, active } = props

  const data = useQuery<IListResponseUom>(
    ['dataTableUomCategory', page, pageSize, idOdoo, name, active],
    async () => {
      const filter = {
        page: page,
        pageSize: pageSize,
        idOdoo: idOdoo,
        name: name,
        active: active
      }
      const { data: axiosData } = await services.getDataUomCategory(filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetUomCategory
