import { useMutation } from '@tanstack/react-query'
import { IApiDetailProduct } from '../types'
import * as services from '../service/index'

interface IProps {
  goodsReceivePurchaseOrderProductId: string
}

const useGetMutationDetailProduct = () => {
  const data = useMutation<IApiDetailProduct, unknown, IProps>(async (props: IProps) => {
    const { goodsReceivePurchaseOrderProductId } = props
    const response = await services.getDetailProduct(goodsReceivePurchaseOrderProductId)
    if (!response) return Promise.reject('Error Detail Product')
    return response
  })
  return data
}

export default useGetMutationDetailProduct
