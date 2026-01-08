import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListProduct = (props: any) => {
  const { categoryOutletIds, categoryGeneralIds } = props

  const data = useQuery(
    ['product-item-dropdown', categoryOutletIds, categoryGeneralIds],
    async () => {
      return services.missionOnRequestListProduct({ categoryOutletIds, categoryGeneralIds })
    },
    {
      enabled: Boolean(categoryOutletIds.length) || Boolean(categoryGeneralIds.length)
    }
  )

  return data
}

export default useGetListProduct
