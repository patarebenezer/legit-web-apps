import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiProuctPrice } from '../types'

interface IProps {
  productId: number
  customerId: string
}

const useGetProductPrice = (props: IProps) => {
  const { productId, customerId } = props

  const data = useQuery<IApiProuctPrice>(
    ['sales-order-prouct-price', productId, customerId],
    async () => {
      const { data: axiosData } = await services.getProductPrice(productId, customerId)
      return axiosData
    },
    { enabled: Boolean(productId && customerId) }
  )

  return data
}

export default useGetProductPrice
