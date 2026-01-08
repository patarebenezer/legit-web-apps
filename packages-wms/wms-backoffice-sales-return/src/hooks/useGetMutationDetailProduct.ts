import { useMutation } from '@tanstack/react-query'
import { IApiDetailProduct } from '../types'
import * as services from '../service/index'

interface IProps {
  salesOrderOutId: string
  salesOrderOutInventoryId: string
}

const useGetMutationDetailProduct = () => {
  const data = useMutation<IApiDetailProduct, unknown, IProps>(async (props: IProps) => {
    const { salesOrderOutId, salesOrderOutInventoryId } = props
    const response = await services.getDetailProductSalesReturn(salesOrderOutId, salesOrderOutInventoryId)
    if (!response) return Promise.reject('Error Detail Product')
    return response
  })
  return data
}

export default useGetMutationDetailProduct
