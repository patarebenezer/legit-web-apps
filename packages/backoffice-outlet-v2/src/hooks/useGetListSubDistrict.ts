import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  regionId: number | undefined
}

const useGetListSubDistrict = (props: IProps) => {
  const { regionId } = props

  const data = useQuery(
    ['list-sub-district', regionId],
    async () => {
      return await services.outletV2OnrequestListSubDistrict(regionId)
    },
    {
      enabled: regionId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListSubDistrict
