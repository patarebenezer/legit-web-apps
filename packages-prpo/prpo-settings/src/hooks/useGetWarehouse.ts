import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetWarehouse = (user_id: number, site: string) => {
  const { data, refetch } = useQuery(
    ['all-data-disbursement', user_id, site],
    async () => {
      const payload = {
        user_id: user_id,
        site: site
      }

      const { data: axiosData } = await services.getWarehouse(payload)
      return axiosData.result
    },
    { refetchOnWindowFocus: false, enabled: false }
  )
  return { data, refetch }
}

export default useGetWarehouse
