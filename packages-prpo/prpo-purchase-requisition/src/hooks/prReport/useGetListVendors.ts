import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListVendors = () => {
  const data = useQuery<any>(
    ['masterdata-vendor'],
    async () => {
      const filter = {
        paged: false
      }

      const { data: axiosData } = await services.mdVendorGetList(filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListVendors
