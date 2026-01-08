import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  regionId: number | undefined
}

const useGetListDistrict = (props: IProps) => {
  const { regionId } = props

  const data = useQuery(
    ['list-district', regionId],
    async () => {
      return await services.outletV2OnrequestListDistrict(regionId)
    },
    {
      enabled: regionId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListDistrict
