import { useQuery } from '@tanstack/react-query'
// import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

const useGetListPrLines = (id?: any, param?: any) => {
  //   const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['list-PrLines', id, param],
    async () => {
      const filter = {
        paged: true,
        statusUser: 3,
        statusPurchasing: 5,
        PageNumber: 1,
        PageSize: 200
        // QuerySearch: param
      }

      const { data: axiosData } = await services.prConvertItemLines(filter, id)

      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPrLines
