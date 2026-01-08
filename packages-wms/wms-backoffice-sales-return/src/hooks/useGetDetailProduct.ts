import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailProduct } from '../types'

interface IProps {
  salesOrderId: string
  salesOrderPickListInventoryId: string
}

const useGetDetailProduct = (props: IProps) => {
  const { salesOrderId, salesOrderPickListInventoryId } = props

  const data = useQuery<IApiDetailProduct>(
    ['sales-return-detail-product', salesOrderId, salesOrderPickListInventoryId],
    async () => {
      const { data: axiosData } = await services.getDetailProductSalesReturn(
        salesOrderId,
        salesOrderPickListInventoryId
      )
      return axiosData
    },
    { enabled: Boolean(salesOrderPickListInventoryId) }
  )

  return data
}

export default useGetDetailProduct
