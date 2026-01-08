import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseListWarehouse } from 'src/types'

const useGetWarehouse = () => {
  const data = useQuery<IApiResponseListWarehouse>(
    ['masterdata-warehouse'],
    async () => {
      const filter = {
        paged: false
      }

      const { data: axiosData } = await services.masterWarehouse(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetWarehouse
