import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetlistBrand = (props: any) => {
  const { openModal } = props
  const data = useQuery(
    ['brand-dropdown'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: ''
      }
      const { data: axiosData } = await services.missionOnRequestListBrand(filter)
      return axiosData
    },
    {
      enabled: openModal
    }
  )
  return data
}

export default useGetlistBrand
