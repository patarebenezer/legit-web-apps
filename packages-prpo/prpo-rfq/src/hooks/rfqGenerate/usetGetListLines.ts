import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListLines = (requisitionId?: string, param?: string) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['listLines', requisitionId, param],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200,
        whse_code: userData.user_whse.default_whse_code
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
