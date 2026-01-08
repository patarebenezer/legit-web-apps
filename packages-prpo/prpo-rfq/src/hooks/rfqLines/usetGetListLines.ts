import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListLines = (requisitionId?: string, param?: string) => {
  const data = useQuery<any>(
    [`listLines.${requisitionId}`, param],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200
        // QuerySearch: param
      }

      const { data: axiosData } = await services.prItemGetListLines(requisitionId, filter)
      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListLines
