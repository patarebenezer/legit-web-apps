import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  regionId: number | undefined
}

const useGetListProvicnce = (props: IProps) => {
  const { regionId } = props

  const data = useQuery(
    ['list-province', regionId],
    async () => {
      return await services.outletV2OnrequestListProvince(regionId)
    },
    {
      enabled: regionId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListProvicnce
