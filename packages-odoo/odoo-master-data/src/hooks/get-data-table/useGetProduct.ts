import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsProduct, IListResponseProduct } from 'src/types'

const useGetProduct = (props: IListParamsProduct) => {
  const { page, pageSize, idOdooProduct, code, name, categId, uomId } = props

  const data = useQuery<IListResponseProduct>(
    ['dataTableProduct', page, pageSize, idOdooProduct, code, name, categId, uomId],
    async () => {
      const filter = {
        idOdooProduct: idOdooProduct,
        code: code,
        name: name,
        categId: categId,
        uomId: uomId
      }
      const { data: axiosData } = await services.getDataProduct(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetProduct
