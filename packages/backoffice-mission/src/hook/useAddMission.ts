import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsMission } from '../types'

const useAddMission = () => {
  const data = useMutation(async (payload: IPropsMission) => {
    return await services.missionOnRequestAdd(payload)
  })
  return data
}

export default useAddMission
