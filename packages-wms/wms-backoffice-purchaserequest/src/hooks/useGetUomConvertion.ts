import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetUomConvertion = (masterProductId: number) => {
  const data = useQuery(
    ['uom-dropdown-pr', masterProductId],
    async () => {
      return await services.getUomConvertion(masterProductId)
    },
    {
      enabled: Boolean(masterProductId)
    }
  )
  return data
}

export default useGetUomConvertion
