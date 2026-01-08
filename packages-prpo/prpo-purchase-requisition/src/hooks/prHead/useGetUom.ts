import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useUomList = (siteCode?: string) => {
  const data: any = useQuery(
    ['uom-list', siteCode],
    async () => {
      const { data: axiosData } = await services.uomGetList(siteCode)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useUomList
