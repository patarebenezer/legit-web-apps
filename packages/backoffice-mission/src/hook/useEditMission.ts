import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsMission } from '../types'

type IProps = {
  missionID: string
}

const useEditMission = (props: IProps) => {
  const { missionID } = props

  const data = useMutation(async (payload: IPropsMission) => {
    return await services.missionOnrequestUpdate(payload, missionID)
  })
  return data
}

export default useEditMission
