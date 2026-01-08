import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  regionId: number | undefined
}

const useGetListCity = (props: IProps) => {
  const { regionId } = props

  const data = useQuery(
    ['list-city', regionId],
    async () => {
      return await services.outletV2OnrequestListCity(regionId)
    },
    {
      enabled: regionId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListCity
