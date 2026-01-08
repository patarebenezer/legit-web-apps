import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

const useGetListTable = () => {
  const data = useQuery<any>(
    ['masterdata-matrix-user'],
    async () => {
      const { data: axiosData } = await services.mdMatrixGetListUser()
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
