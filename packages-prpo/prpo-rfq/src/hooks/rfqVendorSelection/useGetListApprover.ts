import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

const useGetListApprover = () => {
  const data = useQuery<any>(
    ['listApprover'],
    async () => {
      const { data: axiosData } = await services.rfqListApprover()
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListApprover
