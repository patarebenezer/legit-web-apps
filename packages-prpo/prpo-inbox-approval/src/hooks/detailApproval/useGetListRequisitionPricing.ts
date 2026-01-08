import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListRequisitionPricing = (valueQty?: any, valueDiscount?: any, valuePrice?: any) => {
  const data = useQuery<any>(
    ['masterdata-vendor', valueQty, valueDiscount, valuePrice],
    async () => {
      const filter = {
        // paged: true,
        // PageNumber: 1,
        // PageSize: 200,
        // QuerySearch: param
      }

      const { data: axiosData } = await services.getPriceRequisition(valueQty, valueDiscount, valuePrice)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListRequisitionPricing
