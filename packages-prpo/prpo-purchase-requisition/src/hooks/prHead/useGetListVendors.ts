import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListTable = (param?: string) => {
  const data = useQuery<any>(['masterdata-vendor', param], async () => {
    const filter = {
      paged: true,
      PageNumber: 1,
      PageSize: 200,
      QuerySearch: param
    }

    const { data: axiosData } = await services.mdVendorGetList(filter)
    return axiosData.result.data
  },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
