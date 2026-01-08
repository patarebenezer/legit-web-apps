import { useQuery } from '@tanstack/react-query'
// import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

const useGetListPoHead = (param?: string) => {
  //   const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['list-PoHead', param],
    async () => {
      const filter = {
        paged: false,
        PageNumber: 1,
        PageSize: 200,
        QuerySearch: param
      }

      const { data: axiosData } = await services.poReportGetList(filter)

      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPoHead
