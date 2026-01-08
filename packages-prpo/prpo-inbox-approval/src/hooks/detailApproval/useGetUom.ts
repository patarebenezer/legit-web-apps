import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useUomList = (site_code: string) => {
  const data: any = useQuery(
    ['uom-list', site_code],
    async () => {
      const { data: axiosData } = await services.uomGetList(site_code)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useUomList
