import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseItemProduct } from '../types'

export interface IProps {
  search: string
}
const useGetListProduct = (props: IProps) => {
  const { search } = props

  const data = useQuery<IApiResponseItemProduct>(
    ['item-warehouse-list-product-data', search || 'empty'],
    async () => {
      return await services.itemWarehouseOnRequestGetListProduct(props)
    },
    { keepPreviousData: true }
  )

  return data
}

export default useGetListProduct
