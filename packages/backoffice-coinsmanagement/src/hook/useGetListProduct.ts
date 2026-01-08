import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListProduct = (props: any) => {
  const { categoryOutletIds } = props

  const data = useQuery(
    ['product-item-dropdown', categoryOutletIds],
    async () => {
      return services.coinsOnRequestListProduct({ categoryOutletIds })
    },
    {
      enabled: Boolean(categoryOutletIds.length)
    }
  )

  return data
}

export default useGetListProduct
