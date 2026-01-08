import { useQuery } from '@tanstack/react-query'
import { IPropsDetailMission } from 'src/types'
import * as services from '../service/index'

const useGetDetailMission = (props: IPropsDetailMission) => {
  const { missionID } = props

  const data = useQuery(
    ['mission-detail', missionID],
    async () => {
      return await services.missionOnRequestDetailMission({ missionID })
    },
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(missionID)
    }
  )
  return data
}

export default useGetDetailMission
