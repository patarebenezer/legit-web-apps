import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service'

const useGetUomConversions = (itemCode?: string) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data: any = useQuery(
    ['uomconversion-list', itemCode],
    async () => {
      if (itemCode !== '') {
        const { data: axiosData } = await services.uomConversionsGetList(userData.user_whse.default_site_code, itemCode)
        return axiosData.result
      } else {
        return []
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetUomConversions
