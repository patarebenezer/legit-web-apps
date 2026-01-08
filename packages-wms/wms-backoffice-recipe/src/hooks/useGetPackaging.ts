import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetPackaging = (masterProductId: string) => {
  const data = useQuery(
    ['uom-dropdown', masterProductId],
    async () => {
      return await services.getUomConvertion(masterProductId)
    },
    {
      enabled: masterProductId !== '0'
    }
  )
  return data
}

export default useGetPackaging
