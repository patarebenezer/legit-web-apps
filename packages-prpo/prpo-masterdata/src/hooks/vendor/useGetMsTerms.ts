import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'
import { useAppSelector } from 'prpo/src/hooks/useStore'

const useGetMsTerms = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['msTerms-list'],
    async () => {
      const filter = {
        PageSize: 200,
        QuerySearch: '',
        paged: true,
        PageNumber: 1
      }

      const { data: axiosData } = await services.msTerms(filter, userData?.user_whse?.default_site_code)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetMsTerms
