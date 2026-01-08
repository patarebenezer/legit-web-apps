import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListTask = (props: { missionID: string }) => {
  const { missionID } = props

  const data = useQuery(['task-list', missionID], async () => {
    return await services.missionOnRequestListTask({ missionID })
  })
  return data
}

export default useGetListTask
