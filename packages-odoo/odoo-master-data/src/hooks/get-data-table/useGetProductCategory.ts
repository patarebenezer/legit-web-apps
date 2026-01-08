import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsProductCategory, IListResponseProductCateg } from 'src/types'

const useGetProductCategory = (props: IListParamsProductCategory) => {
  const { page, pageSize, idOdooProductCategory, name } = props

  const data = useQuery<IListResponseProductCateg>(
    ['dataTableProductCategory', page, pageSize, idOdooProductCategory, name],
    async () => {
      const filter = {
        idOdooProductCategory: idOdooProductCategory,
        name: name
      }
      const { data: axiosData } = await services.getDataProductCategory(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetProductCategory
