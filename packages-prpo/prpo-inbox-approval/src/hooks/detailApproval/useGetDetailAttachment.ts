import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useGetListDetailAttachment = (numberId: number) => {
  const { data, refetch, isLoading } = useQuery(
    ['all-data-disbursement', numberId],
    async () => {
      if (numberId !== 0) {
        const { data: axiosData } = await services.getListDetailAttachment({ id: numberId })
        return axiosData.result
      } else {
        return []
      }
    },
    { refetchOnWindowFocus: false, enabled: false, keepPreviousData: false }
  )
  return { data, refetch, isLoading }
}

export default useGetListDetailAttachment
