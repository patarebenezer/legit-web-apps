import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseProductList } from 'src/types'

type IProps = {
  salesOrderId: string
  pickListId: string | null
}

const useGetProductList = (props: IProps) => {
  const { salesOrderId, pickListId } = props

  const data = useQuery<IApiResponseProductList>(
    ['sales-order-picklist-product-list', salesOrderId, pickListId],
    async () => {
      const { data: axiosData } = await services.getProductListPicklist(salesOrderId, pickListId)
      return axiosData
    },
    {
      keepPreviousData: true
    }
  )

  return data
}

export default useGetProductList
