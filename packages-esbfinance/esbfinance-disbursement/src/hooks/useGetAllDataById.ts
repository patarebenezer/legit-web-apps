import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetAllDataById = (numberId: number) => {
  const { data, refetch } = useQuery(
    ['all-data-disbursement', numberId],
    async () => {
      const { data: axiosData } = await services.getAllDataById({ id: numberId })
      return axiosData.result
    },
    { refetchOnWindowFocus: false, enabled: false }
  )
  return { data, refetch }
}

export default useGetAllDataById
